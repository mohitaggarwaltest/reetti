/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * REETTI RIWAAJ — COMPREHENSIVE GOOGLE APPS SCRIPT BACKEND API
 * Shadi Aapki, Sajawat Hamari!
 * 
 * Centralized backend API replacing Firebase Auth and Firestore.
 * Google Sheets serves as the database with Apps Script as the Web App API.
 */

// ============================================================================
// CONFIGURATION & CONSTANTS
// ============================================================================

var ADMIN_EMAILS = [
  'admin@reetiriwaaj.com',
  'mohitaggarwalcontact@gmail.com'
];

var SESSION_EXPIRY_DAYS = 7;
var RESET_TOKEN_EXPIRY_HOURS = 2;
var HASH_ITERATIONS = 3000;

// Sheet Tab Names
var SHEETS = {
  USERS: 'Users',
  SESSIONS: 'Sessions',
  SERVICES: 'Services',
  GALLERY: 'Gallery',
  REVIEWS: 'Reviews',
  ENQUIRIES: 'Contact Enquiries',
  NEWSLETTER: 'Newsletter',
  SETTINGS: 'Settings',
  SITE_CONTENT: 'SiteContent',
  CATEGORIES: 'Categories',
  PASSWORD_RESETS: 'PasswordResets'
};

// ============================================================================
// HTTP HANDLERS (doPost, doGet)
// ============================================================================

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'health';
  
  if (action === 'health') {
    return jsonResponse(true, 'Reetti Riwaaj API is online and functional.', {
      timestamp: new Date().toISOString(),
      version: '2.0.0'
    });
  }

  // Support read actions via GET for convenience
  try {
    switch (action) {
      case 'getServices':
        return jsonResponse(true, 'Services retrieved', getServices());
      case 'getGallery':
        return jsonResponse(true, 'Gallery retrieved', getGallery());
      case 'getReviews':
        return jsonResponse(true, 'Reviews retrieved', getReviews(false));
      case 'getSettings':
        return jsonResponse(true, 'Settings retrieved', getSettings());
      case 'getSiteContent':
        return jsonResponse(true, 'Site content retrieved', getSiteContent());
      case 'getCategories':
        return jsonResponse(true, 'Categories retrieved', getCategories());
      default:
        return jsonResponse(true, 'Reetti Riwaaj Web App is active.');
    }
  } catch (err) {
    return jsonResponse(false, err.toString(), null);
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    // Acquire lock for up to 30 seconds for transactional safety
    lock.waitLock(30000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse(false, 'Missing request payload.');
    }

    var body;
    try {
      body = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse(false, 'Invalid JSON body: ' + parseErr.message);
    }

    var action = body.action || '';
    var sessionToken = body.sessionToken || '';

    // Route actions
    switch (action) {
      // ----------------- DATABASE SETUP -----------------
      case 'initDatabase':
      case 'initializeDatabase':
        return jsonResponse(true, 'Database initialized successfully.', initializeDatabase(body.seedInitialData));

      // ----------------- AUTHENTICATION -----------------
      case 'register':
      case 'registerUser':
        return registerUser(body);

      case 'login':
      case 'loginUser':
        return loginUser(body);

      case 'logout':
      case 'logoutUser':
        return logoutUser(sessionToken);

      case 'verifySession':
        return verifySessionHandler(sessionToken);

      case 'getUserProfile':
        return getUserProfileHandler(sessionToken);

      case 'updateUserProfile':
        return updateUserProfileHandler(sessionToken, body);

      case 'requestPasswordReset':
        return requestPasswordResetHandler(body);

      case 'resetPassword':
        return resetPasswordHandler(body);

      // ----------------- SERVICES -----------------
      case 'getServices':
        return jsonResponse(true, 'Services retrieved', getServices());

      case 'createService':
        return requireAdmin(sessionToken, function() {
          return createService(body.service);
        });

      case 'updateService':
        return requireAdmin(sessionToken, function() {
          return updateService(body.id, body.service);
        });

      case 'deleteService':
        return requireAdmin(sessionToken, function() {
          return deleteService(body.id);
        });

      // ----------------- GALLERY -----------------
      case 'getGallery':
        return jsonResponse(true, 'Gallery retrieved', getGallery());

      case 'createGalleryItem':
        return requireAdmin(sessionToken, function() {
          return createGalleryItem(body.item);
        });

      case 'updateGallery':
      case 'updateGalleryItem':
        return requireAdmin(sessionToken, function() {
          return updateGalleryItem(body.id, body.item);
        });

      case 'deleteGalleryItem':
        return requireAdmin(sessionToken, function() {
          return deleteGalleryItem(body.id);
        });

      // ----------------- REVIEWS -----------------
      case 'getReviews':
        var isAdmin = false;
        if (sessionToken) {
          try {
            var user = authenticateSession(sessionToken);
            isAdmin = (user.role === 'admin');
          } catch(e) {}
        }
        return jsonResponse(true, 'Reviews retrieved', getReviews(isAdmin));

      case 'submitReview':
        return submitReviewHandler(body, sessionToken);

      case 'approveReview':
      case 'updateReviewStatus':
        return requireAdmin(sessionToken, function() {
          return updateReviewStatus(body.id, body.status);
        });

      case 'deleteReview':
        return requireAdmin(sessionToken, function() {
          return deleteReview(body.id);
        });

      // ----------------- CONTACT ENQUIRIES -----------------
      case 'enquiry': // Compatibility with existing Code.gs
      case 'submitEnquiry':
        return submitEnquiryHandler(body);

      case 'getEnquiries':
        return requireAdmin(sessionToken, function() {
          return jsonResponse(true, 'Enquiries retrieved', getEnquiries());
        });

      case 'updateEnquiryStatus':
        return requireAdmin(sessionToken, function() {
          return updateEnquiryStatus(body.id, body.status, body.adminNotes);
        });

      case 'deleteEnquiry':
        return requireAdmin(sessionToken, function() {
          return deleteEnquiry(body.id);
        });

      // ----------------- NEWSLETTER -----------------
      case 'newsletter': // Compatibility with existing Code.gs
      case 'subscribeNewsletter':
        return subscribeNewsletterHandler(body);

      case 'getNewsletterSubscribers':
        return requireAdmin(sessionToken, function() {
          return jsonResponse(true, 'Subscribers retrieved', getNewsletterSubscribers());
        });

      // ----------------- SETTINGS -----------------
      case 'getSettings':
        return jsonResponse(true, 'Settings retrieved', getSettings());

      case 'updateSettings':
        return requireAdmin(sessionToken, function() {
          return updateSettings(body.settings);
        });

      // ----------------- SITE CONTENT -----------------
      case 'getSiteContent':
        return jsonResponse(true, 'Site content retrieved', getSiteContent());

      case 'updateSiteContent':
        return requireAdmin(sessionToken, function() {
          return updateSiteContent(body.content);
        });

      // ----------------- CATEGORIES -----------------
      case 'getCategories':
        return jsonResponse(true, 'Categories retrieved', getCategories());

      case 'updateCategories':
        return requireAdmin(sessionToken, function() {
          return updateCategories(body.serviceCategories, body.galleryCategories);
        });

      // ----------------- USERS (ADMIN) -----------------
      case 'getUsers':
        return requireAdmin(sessionToken, function() {
          return jsonResponse(true, 'Users retrieved', getUsersList());
        });

      case 'updateUserStatus':
        return requireAdmin(sessionToken, function() {
          return updateUserStatus(body.userId, body.accountStatus, body.role);
        });

      case 'deleteUser':
        return requireAdmin(sessionToken, function() {
          return deleteUser(body.userId);
        });

      // ----------------- DASHBOARD STATS -----------------
      case 'getAdminDashboardStats':
        return requireAdmin(sessionToken, function() {
          return jsonResponse(true, 'Stats retrieved', getAdminDashboardStats());
        });

      // ----------------- BATCH ALL DATA -----------------
      case 'getAllData':
        return jsonResponse(true, 'All public data retrieved', {
          services: getServices(),
          gallery: getGallery(),
          reviews: getReviews(false),
          settings: getSettings(),
          siteContent: getSiteContent(),
          categories: getCategories()
        });

      default:
        return jsonResponse(false, 'Unknown action: ' + action);
    }
  } catch (error) {
    return jsonResponse(false, 'Server execution error: ' + error.toString());
  } finally {
    lock.releaseLock();
  }
}

// ============================================================================
// RESPONSE HELPER
// ============================================================================

function jsonResponse(success, message, data) {
  var output = {
    success: success,
    status: success ? 'success' : 'error', // backwards compatibility
    message: message || '',
    data: data !== undefined ? data : null
  };
  return ContentService.createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================================================
// DATABASE INITIALIZATION & SCHEMA MIGRATION
// ============================================================================

function initializeDatabase(seedData) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var schema = {
    Users: [
      'userId', 'fullName', 'email', 'phone', 'passwordHash',
      'passwordSalt', 'role', 'accountStatus', 'createdAt', 'updatedAt'
    ],
    Sessions: [
      'sessionId', 'userId', 'tokenHash', 'createdAt', 'expiresAt', 'status'
    ],
    Services: [
      'serviceId', 'title', 'description', 'category', 'price',
      'image', 'inclusions', 'status', 'displayOrder', 'createdAt', 'updatedAt'
    ],
    Gallery: [
      'imageId', 'title', 'imageUrl', 'category', 'description',
      'displayOrder', 'status', 'featured', 'createdAt'
    ],
    Reviews: [
      'reviewId', 'userId', 'userName', 'rating', 'review',
      'eventContext', 'approvalStatus', 'createdAt'
    ],
    'Contact Enquiries': [
      'enquiryId', 'userId', 'name', 'email', 'phone', 'eventType',
      'service', 'eventDate', 'location', 'budget', 'message', 'status', 'adminNotes', 'createdAt'
    ],
    Newsletter: [
      'subscriptionId', 'email', 'status', 'subscribedAt'
    ],
    Settings: [
      'settingKey', 'settingValue', 'updatedAt'
    ],
    SiteContent: [
      'sectionKey', 'contentJson', 'updatedAt'
    ],
    Categories: [
      'type', 'name', 'displayOrder', 'updatedAt'
    ],
    PasswordResets: [
      'resetTokenHash', 'userId', 'email', 'expiresAt', 'status', 'createdAt'
    ]
  };

  var results = [];

  for (var sheetName in schema) {
    var headers = schema[sheetName];
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length)
        .setFontWeight('bold')
        .setBackground('#790D25')
        .setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
      results.push('Created ' + sheetName);
    } else {
      // Validate or update headers without overwriting existing data
      var data = sheet.getDataRange().getValues();
      if (data.length === 0 || !data[0] || data[0].length === 0 || data[0][0] === '') {
        sheet.appendRow(headers);
        sheet.getRange(1, 1, 1, headers.length)
          .setFontWeight('bold')
          .setBackground('#790D25')
          .setFontColor('#FFFFFF');
        sheet.setFrozenRows(1);
        results.push('Added headers to ' + sheetName);
      } else {
        results.push(sheetName + ' already exists with ' + (data.length - 1) + ' rows');
      }
    }
  }

  return results;
}

// ============================================================================
// CRYPTOGRAPHY & SECURITY HELPERS
// ============================================================================

function generateSalt() {
  var raw = Utilities.getUuid() + '-' + new Date().getTime() + '-' + Math.random();
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, raw));
}

function hashPassword(password, salt) {
  var combined = password + '::' + salt;
  var sig = combined;
  for (var i = 0; i < HASH_ITERATIONS; i++) {
    var bytes = Utilities.computeHmacSha256Signature(sig, salt);
    sig = Utilities.base64Encode(bytes);
  }
  return sig;
}

function hashToken(token) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token);
  return Utilities.base64Encode(bytes);
}

function generateSecureToken() {
  return Utilities.getUuid() + '-' + Utilities.getUuid();
}

function isEmailAdmin(email) {
  if (!email) return false;
  var clean = email.toString().toLowerCase().trim();
  for (var i = 0; i < ADMIN_EMAILS.length; i++) {
    if (ADMIN_EMAILS[i].toLowerCase().trim() === clean) return true;
  }
  return clean.indexOf('admin@') === 0;
}

// ============================================================================
// AUTHENTICATION SYSTEM
// ============================================================================

function registerUser(body) {
  var fullName = (body.fullName || '').trim();
  var email = (body.email || '').trim().toLowerCase();
  var phone = (body.phone || '').trim();
  var password = body.password || '';

  if (!fullName || !email || !password) {
    return jsonResponse(false, 'Full name, email, and password are required.');
  }

  if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
    return jsonResponse(false, 'Please enter a valid email address.');
  }

  if (password.length < 6) {
    return jsonResponse(false, 'Password must be at least 6 characters.');
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var userSheet = getOrCreateSheet(SHEETS.USERS);
  var users = getSheetObjects(userSheet);

  // Check duplicate email
  for (var i = 0; i < users.length; i++) {
    if (users[i].email && users[i].email.toLowerCase().trim() === email) {
      return jsonResponse(false, 'An account with this email address already exists. Please log in.');
    }
  }

  var salt = generateSalt();
  var pwHash = hashPassword(password, salt);
  var userId = 'usr_' + Utilities.getUuid().substring(0, 12);
  var role = isEmailAdmin(email) ? 'admin' : 'user';
  var now = new Date().toISOString();

  userSheet.appendRow([
    userId,
    fullName,
    email,
    safeText(phone),
    pwHash,
    salt,
    role,
    'active',
    now,
    now
  ]);

  // Create session
  var session = createSession(userId);

  var userProfile = {
    uid: userId,
    userId: userId,
    fullName: fullName,
    email: email,
    phone: phone,
    role: role,
    accountStatus: 'active',
    createdAt: now
  };

  return jsonResponse(true, 'Account registered successfully.', {
    sessionToken: session.token,
    user: userProfile
  });
}

function loginUser(body) {
  var email = (body.email || '').trim().toLowerCase();
  var password = body.password || '';

  if (!email || !password) {
    return jsonResponse(false, 'Email and password are required.');
  }

  var userSheet = getOrCreateSheet(SHEETS.USERS);
  var users = getSheetObjects(userSheet);
  var foundUser = null;

  for (var i = 0; i < users.length; i++) {
    if (users[i].email && users[i].email.toLowerCase().trim() === email) {
      foundUser = users[i];
      break;
    }
  }

  if (!foundUser) {
    return jsonResponse(false, 'Invalid email or password.');
  }

  if (foundUser.accountStatus === 'suspended') {
    return jsonResponse(false, 'This account has been suspended. Please contact Reetti Riwaaj support.');
  }

  var checkHash = hashPassword(password, foundUser.passwordSalt);
  if (checkHash !== foundUser.passwordHash) {
    return jsonResponse(false, 'Invalid email or password.');
  }

  // Update role dynamically if email matches admin list
  var actualRole = isEmailAdmin(email) ? 'admin' : (foundUser.role || 'user');

  var session = createSession(foundUser.userId);

  var userProfile = {
    uid: foundUser.userId,
    userId: foundUser.userId,
    fullName: foundUser.fullName,
    email: foundUser.email,
    phone: foundUser.phone || '',
    role: actualRole,
    accountStatus: foundUser.accountStatus || 'active',
    createdAt: foundUser.createdAt
  };

  return jsonResponse(true, 'Logged in successfully.', {
    sessionToken: session.token,
    user: userProfile
  });
}

function createSession(userId) {
  var sessionSheet = getOrCreateSheet(SHEETS.SESSIONS);
  var token = generateSecureToken();
  var tokenH = hashToken(token);
  var sessionId = 'ses_' + Utilities.getUuid().substring(0, 12);
  var now = new Date();
  var expiresAt = new Date(now.getTime() + (SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000)).toISOString();

  sessionSheet.appendRow([
    sessionId,
    userId,
    tokenH,
    now.toISOString(),
    expiresAt,
    'active'
  ]);

  return { token: token, expiresAt: expiresAt };
}

function authenticateSession(sessionToken) {
  if (!sessionToken) {
    throw new Error('Authentication required.');
  }

  var tokenH = hashToken(sessionToken);
  var sessionSheet = getOrCreateSheet(SHEETS.SESSIONS);
  var sessions = getSheetObjects(sessionSheet);
  var activeSession = null;
  var now = new Date().toISOString();

  for (var i = 0; i < sessions.length; i++) {
    if (sessions[i].tokenHash === tokenH && sessions[i].status === 'active') {
      if (sessions[i].expiresAt > now) {
        activeSession = sessions[i];
        break;
      }
    }
  }

  if (!activeSession) {
    throw new Error('Session has expired or is invalid. Please log in again.');
  }

  var userSheet = getOrCreateSheet(SHEETS.USERS);
  var users = getSheetObjects(userSheet);
  var user = null;

  for (var j = 0; j < users.length; j++) {
    if (users[j].userId === activeSession.userId) {
      user = users[j];
      break;
    }
  }

  if (!user) {
    throw new Error('User record not found.');
  }

  if (user.accountStatus === 'suspended') {
    throw new Error('Account suspended.');
  }

  var actualRole = isEmailAdmin(user.email) ? 'admin' : (user.role || 'user');

  return {
    uid: user.userId,
    userId: user.userId,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone || '',
    role: actualRole,
    accountStatus: user.accountStatus || 'active',
    createdAt: user.createdAt
  };
}

function requireAdmin(sessionToken, callback) {
  try {
    var user = authenticateSession(sessionToken);
    if (user.role !== 'admin') {
      return jsonResponse(false, 'Unauthorized: Administrator privileges required.');
    }
    return callback(user);
  } catch (err) {
    return jsonResponse(false, 'Authorization failed: ' + err.message);
  }
}

function logoutUser(sessionToken) {
  if (!sessionToken) {
    return jsonResponse(true, 'Logged out.');
  }
  var tokenH = hashToken(sessionToken);
  var sessionSheet = getOrCreateSheet(SHEETS.SESSIONS);
  var values = sessionSheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][2] === tokenH) { // tokenHash is col 3 (index 2)
      sessionSheet.getRange(i + 1, 6).setValue('revoked'); // status is col 6
      break;
    }
  }

  return jsonResponse(true, 'Logged out successfully.');
}

function verifySessionHandler(sessionToken) {
  try {
    var user = authenticateSession(sessionToken);
    return jsonResponse(true, 'Session active', { user: user });
  } catch (e) {
    return jsonResponse(false, e.message, null);
  }
}

function getUserProfileHandler(sessionToken) {
  try {
    var user = authenticateSession(sessionToken);
    return jsonResponse(true, 'Profile retrieved', { user: user });
  } catch (e) {
    return jsonResponse(false, e.message, null);
  }
}

function updateUserProfileHandler(sessionToken, body) {
  try {
    var authUser = authenticateSession(sessionToken);
    var userSheet = getOrCreateSheet(SHEETS.USERS);
    var values = userSheet.getDataRange().getValues();

    for (var i = 1; i < values.length; i++) {
      if (values[i][0] === authUser.userId) { // userId is col 1
        if (body.fullName) values[i][1] = body.fullName;
        if (body.phone !== undefined) values[i][3] = safeText(body.phone);
        values[i][9] = new Date().toISOString(); // updatedAt

        userSheet.getRange(i + 1, 1, 1, values[i].length).setValues([values[i]]);
        
        authUser.fullName = values[i][1];
        authUser.phone = values[i][3];
        break;
      }
    }

    return jsonResponse(true, 'Profile updated successfully.', { user: authUser });
  } catch (e) {
    return jsonResponse(false, e.message);
  }
}

function requestPasswordResetHandler(body) {
  var email = (body.email || '').trim().toLowerCase();
  if (!email) return jsonResponse(false, 'Email is required.');

  var userSheet = getOrCreateSheet(SHEETS.USERS);
  var users = getSheetObjects(userSheet);
  var foundUser = null;

  for (var i = 0; i < users.length; i++) {
    if (users[i].email && users[i].email.toLowerCase().trim() === email) {
      foundUser = users[i];
      break;
    }
  }

  // Security best practice: don't reveal whether user exists or not, but create token if exists
  if (foundUser) {
    var resetSheet = getOrCreateSheet(SHEETS.PASSWORD_RESETS);
    var resetToken = generateSecureToken();
    var resetTokenH = hashToken(resetToken);
    var now = new Date();
    var expiresAt = new Date(now.getTime() + (RESET_TOKEN_EXPIRY_HOURS * 60 * 60 * 1000)).toISOString();

    resetSheet.appendRow([
      resetTokenH,
      foundUser.userId,
      email,
      expiresAt,
      'active',
      now.toISOString()
    ]);

    // Send email using Apps Script MailApp if quota allows
    try {
      MailApp.sendEmail({
        to: email,
        subject: 'Reetti Riwaaj Password Reset Request',
        body: 'Hello ' + foundUser.fullName + ',\n\n' +
              'We received a request to reset your Reetti Riwaaj account password.\n' +
              'Your secure password reset code is:\n\n' +
              resetToken + '\n\n' +
              'This code will expire in 2 hours. If you did not request this, please ignore this email.\n\n' +
              'Warm regards,\nReetti Riwaaj Team'
      });
    } catch (mailErr) {
      // In case MailApp quota is exceeded or fails, still allow completion
    }

    return jsonResponse(true, 'Password reset instructions have been sent to your email.', {
      // For testing/development convenience if email fails
      resetTokenPreview: resetToken
    });
  }

  return jsonResponse(true, 'If an account exists with this email, reset instructions have been sent.');
}

function resetPasswordHandler(body) {
  var resetToken = body.resetToken || '';
  var newPassword = body.newPassword || '';

  if (!resetToken || !newPassword) {
    return jsonResponse(false, 'Reset code and new password are required.');
  }

  if (newPassword.length < 6) {
    return jsonResponse(false, 'Password must be at least 6 characters.');
  }

  var resetTokenH = hashToken(resetToken);
  var resetSheet = getOrCreateSheet(SHEETS.PASSWORD_RESETS);
  var resets = getSheetObjects(resetSheet);
  var now = new Date().toISOString();
  var validReset = null;
  var resetRowIdx = -1;

  for (var i = 0; i < resets.length; i++) {
    if (resets[i].resetTokenHash === resetTokenH && resets[i].status === 'active') {
      if (resets[i].expiresAt > now) {
        validReset = resets[i];
        resetRowIdx = i + 2; // +1 for 1-based, +1 for header
        break;
      }
    }
  }

  if (!validReset) {
    return jsonResponse(false, 'Invalid or expired password reset code.');
  }

  // Update user's password
  var userSheet = getOrCreateSheet(SHEETS.USERS);
  var values = userSheet.getDataRange().getValues();
  var updated = false;

  for (var j = 1; j < values.length; j++) {
    if (values[j][0] === validReset.userId) {
      var newSalt = generateSalt();
      var newHash = hashPassword(newPassword, newSalt);
      values[j][4] = newHash; // passwordHash
      values[j][5] = newSalt; // passwordSalt
      values[j][9] = now;     // updatedAt
      userSheet.getRange(j + 1, 1, 1, values[j].length).setValues([values[j]]);
      updated = true;
      break;
    }
  }

  if (!updated) {
    return jsonResponse(false, 'User not found.');
  }

  // Mark reset token used
  resetSheet.getRange(resetRowIdx, 5).setValue('used');

  return jsonResponse(true, 'Password has been reset successfully. Please log in with your new password.');
}

// ============================================================================
// SERVICES CRUD
// ============================================================================

function getServices() {
  var sheet = getOrCreateSheet(SHEETS.SERVICES);
  var rows = getSheetObjects(sheet);
  return rows.map(function(r) {
    var inclusions = [];
    if (r.inclusions) {
      try {
        inclusions = typeof r.inclusions === 'string' ? JSON.parse(r.inclusions) : r.inclusions;
      } catch(e) {
        inclusions = r.inclusions.toString().split(',').map(function(s) { return s.trim(); });
      }
    }
    return {
      id: r.serviceId || '',
      title: r.title || '',
      description: r.description || '',
      category: r.category || '',
      imageUrl: r.image || '',
      startingPrice: r.price || '',
      inclusions: inclusions,
      isPublished: r.status === 'published' || r.status === true || r.status === 'true',
      displayOrder: parseInt(r.displayOrder) || 0,
      createdAt: r.createdAt || new Date().toISOString(),
      updatedAt: r.updatedAt || ''
    };
  });
}

function createService(service) {
  var sheet = getOrCreateSheet(SHEETS.SERVICES);
  var id = service.id || ('srv-' + Utilities.getUuid().substring(0, 8));
  var now = new Date().toISOString();
  var inclusionsStr = JSON.stringify(service.inclusions || []);
  var status = service.isPublished ? 'published' : 'draft';

  sheet.appendRow([
    id,
    service.title || '',
    service.description || '',
    service.category || '',
    service.startingPrice || '',
    service.imageUrl || '',
    inclusionsStr,
    status,
    service.displayOrder || 0,
    now,
    now
  ]);

  return jsonResponse(true, 'Service created successfully.', { id: id });
}

function updateService(id, service) {
  var sheet = getOrCreateSheet(SHEETS.SERVICES);
  var values = sheet.getDataRange().getValues();
  var found = false;

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      if (service.title !== undefined) values[i][1] = service.title;
      if (service.description !== undefined) values[i][2] = service.description;
      if (service.category !== undefined) values[i][3] = service.category;
      if (service.startingPrice !== undefined) values[i][4] = service.startingPrice;
      if (service.imageUrl !== undefined) values[i][5] = service.imageUrl;
      if (service.inclusions !== undefined) values[i][6] = JSON.stringify(service.inclusions);
      if (service.isPublished !== undefined) values[i][7] = service.isPublished ? 'published' : 'draft';
      if (service.displayOrder !== undefined) values[i][8] = service.displayOrder;
      values[i][10] = new Date().toISOString(); // updatedAt

      sheet.getRange(i + 1, 1, 1, values[i].length).setValues([values[i]]);
      found = true;
      break;
    }
  }

  if (!found) return jsonResponse(false, 'Service not found.');
  return jsonResponse(true, 'Service updated successfully.');
}

function deleteService(id) {
  var sheet = getOrCreateSheet(SHEETS.SERVICES);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      sheet.deleteRow(i + 1);
      return jsonResponse(true, 'Service deleted successfully.');
    }
  }
  return jsonResponse(false, 'Service not found.');
}

// ============================================================================
// GALLERY CRUD
// ============================================================================

function getGallery() {
  var sheet = getOrCreateSheet(SHEETS.GALLERY);
  var rows = getSheetObjects(sheet);
  return rows.map(function(r) {
    return {
      id: r.imageId || '',
      title: r.title || '',
      imageUrl: r.imageUrl || '',
      category: r.category || '',
      description: r.description || '',
      featured: r.featured === true || r.featured === 'true' || r.featured === 'yes',
      displayOrder: parseInt(r.displayOrder) || 0,
      createdAt: r.createdAt || new Date().toISOString()
    };
  });
}

function createGalleryItem(item) {
  var sheet = getOrCreateSheet(SHEETS.GALLERY);
  var id = item.id || ('gal-' + Utilities.getUuid().substring(0, 8));
  var now = new Date().toISOString();

  sheet.appendRow([
    id,
    item.title || '',
    item.imageUrl || '',
    item.category || '',
    item.description || '',
    item.displayOrder || 0,
    item.status || 'published',
    item.featured ? 'true' : 'false',
    now
  ]);

  return jsonResponse(true, 'Gallery item added.', { id: id });
}

function updateGalleryItem(id, item) {
  var sheet = getOrCreateSheet(SHEETS.GALLERY);
  var values = sheet.getDataRange().getValues();
  var found = false;

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      if (item.title !== undefined) values[i][1] = item.title;
      if (item.imageUrl !== undefined) values[i][2] = item.imageUrl;
      if (item.category !== undefined) values[i][3] = item.category;
      if (item.description !== undefined) values[i][4] = item.description;
      if (item.displayOrder !== undefined) values[i][5] = item.displayOrder;
      if (item.status !== undefined) values[i][6] = item.status;
      if (item.featured !== undefined) values[i][7] = item.featured ? 'true' : 'false';

      sheet.getRange(i + 1, 1, 1, values[i].length).setValues([values[i]]);
      found = true;
      break;
    }
  }

  if (!found) return jsonResponse(false, 'Gallery item not found.');
  return jsonResponse(true, 'Gallery item updated successfully.');
}

function deleteGalleryItem(id) {
  var sheet = getOrCreateSheet(SHEETS.GALLERY);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      sheet.deleteRow(i + 1);
      return jsonResponse(true, 'Gallery item deleted successfully.');
    }
  }
  return jsonResponse(false, 'Gallery item not found.');
}

// ============================================================================
// REVIEWS
// ============================================================================

function getReviews(includeAll) {
  var sheet = getOrCreateSheet(SHEETS.REVIEWS);
  var rows = getSheetObjects(sheet);
  var list = rows.map(function(r) {
    return {
      id: r.reviewId || '',
      userId: r.userId || '',
      customerName: r.userName || '',
      rating: parseInt(r.rating) || 5,
      reviewText: r.review || '',
      eventContext: r.eventContext || '',
      status: r.approvalStatus || 'pending',
      createdAt: r.createdAt || new Date().toISOString()
    };
  });

  if (includeAll) return list;
  return list.filter(function(item) {
    return item.status === 'approved';
  });
}

function submitReviewHandler(body, sessionToken) {
  var customerName = (body.customerName || body.userName || '').trim();
  var rating = parseInt(body.rating) || 5;
  var reviewText = (body.reviewText || body.review || '').trim();
  var eventContext = (body.eventContext || '').trim();
  var userId = body.userId || '';

  if (sessionToken && !userId) {
    try {
      var user = authenticateSession(sessionToken);
      userId = user.userId;
      if (!customerName) customerName = user.fullName;
    } catch(e) {}
  }

  if (!customerName || !reviewText) {
    return jsonResponse(false, 'Name and review text are required.');
  }

  var sheet = getOrCreateSheet(SHEETS.REVIEWS);
  var reviewId = 'rev-' + Utilities.getUuid().substring(0, 8);
  var now = new Date().toISOString();

  sheet.appendRow([
    reviewId,
    userId,
    customerName,
    rating,
    reviewText,
    eventContext,
    'pending', // Requires admin approval
    now
  ]);

  return jsonResponse(true, 'Your review has been submitted for moderation. Thank you for sharing your experience with Reetti Riwaaj!', {
    id: reviewId
  });
}

function updateReviewStatus(id, status) {
  var sheet = getOrCreateSheet(SHEETS.REVIEWS);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      values[i][6] = status; // approvalStatus is col 7 (index 6)
      sheet.getRange(i + 1, 1, 1, values[i].length).setValues([values[i]]);
      return jsonResponse(true, 'Review status updated to ' + status + '.');
    }
  }
  return jsonResponse(false, 'Review not found.');
}

function deleteReview(id) {
  var sheet = getOrCreateSheet(SHEETS.REVIEWS);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      sheet.deleteRow(i + 1);
      return jsonResponse(true, 'Review deleted successfully.');
    }
  }
  return jsonResponse(false, 'Review not found.');
}

// ============================================================================
// CONTACT ENQUIRIES
// ============================================================================

function submitEnquiryHandler(data) {
  var name = (data.name || '').trim();
  var email = (data.email || '').trim();
  var phone = (data.phone || '').trim();
  var eventType = (data.eventType || '').trim();
  var service = (data.service || '').trim();
  var eventDate = (data.eventDate || '').trim();
  var location = (data.location || '').trim();
  var budget = (data.budget || '').trim();
  var message = (data.message || '').trim();
  var userId = data.userId || '';

  if (!name || !email || !phone) {
    return jsonResponse(false, 'Name, email, and phone are mandatory fields.');
  }

  var sheet = getOrCreateSheet(SHEETS.ENQUIRIES);
  var enquiryId = 'enq-' + Utilities.getUuid().substring(0, 8);
  var now = new Date().toISOString();

  sheet.appendRow([
    enquiryId,
    userId,
    name,
    email,
    safeText(phone),
    eventType,
    service,
    eventDate,
    location,
    budget,
    message,
    'New',
    '',
    now
  ]);

  return jsonResponse(true, 'Enquiry submitted successfully to Reetti Riwaaj records.', {
    enquiryId: enquiryId
  });
}

function getEnquiries() {
  var sheet = getOrCreateSheet(SHEETS.ENQUIRIES);
  var rows = getSheetObjects(sheet);
  return rows.map(function(r) {
    return {
      id: r.enquiryId || r.Timestamp || ('enq-' + Math.random()),
      userId: r.userId || '',
      name: r.name || r.Name || '',
      email: r.email || r.Email || '',
      phone: r.phone || r.Phone || '',
      eventType: r.eventType || r['Event Type'] || '',
      service: r.service || r.Service || '',
      eventDate: r.eventDate || r['Event Date'] || '',
      location: r.location || r.Location || '',
      budget: r.budget || r.Budget || '',
      message: r.message || r.Message || '',
      status: r.status || 'New',
      adminNotes: r.adminNotes || '',
      createdAt: r.createdAt || r.Timestamp || new Date().toISOString()
    };
  });
}

function updateEnquiryStatus(id, status, adminNotes) {
  var sheet = getOrCreateSheet(SHEETS.ENQUIRIES);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      if (status !== undefined) values[i][11] = status; // status is col 12 (index 11)
      if (adminNotes !== undefined) values[i][12] = adminNotes; // adminNotes is col 13 (index 12)
      sheet.getRange(i + 1, 1, 1, values[i].length).setValues([values[i]]);
      return jsonResponse(true, 'Enquiry updated successfully.');
    }
  }
  return jsonResponse(false, 'Enquiry not found.');
}

function deleteEnquiry(id) {
  var sheet = getOrCreateSheet(SHEETS.ENQUIRIES);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === id) {
      sheet.deleteRow(i + 1);
      return jsonResponse(true, 'Enquiry deleted successfully.');
    }
  }
  return jsonResponse(false, 'Enquiry not found.');
}

// ============================================================================
// NEWSLETTER
// ============================================================================

function subscribeNewsletterHandler(data) {
  var email = (data.email || '').trim().toLowerCase();
  if (!email || email.indexOf('@') === -1) {
    return jsonResponse(false, 'Invalid email address.');
  }

  var sheet = getOrCreateSheet(SHEETS.NEWSLETTER);
  var rows = getSheetObjects(sheet);

  for (var i = 0; i < rows.length; i++) {
    var existingEmail = (rows[i].email || rows[i].Email || '').toLowerCase().trim();
    if (existingEmail === email) {
      return jsonResponse(true, 'Already subscribed! Thank you for staying connected with Reetti Riwaaj.');
    }
  }

  var subId = 'sub-' + Utilities.getUuid().substring(0, 8);
  var now = new Date().toISOString();

  sheet.appendRow([
    subId,
    email,
    'Active',
    now
  ]);

  return jsonResponse(true, 'Thank you for subscribing to Reetti Riwaaj inspirations!', {
    subscriptionId: subId
  });
}

function getNewsletterSubscribers() {
  var sheet = getOrCreateSheet(SHEETS.NEWSLETTER);
  var rows = getSheetObjects(sheet);
  return rows.map(function(r) {
    return {
      id: r.subscriptionId || '',
      email: r.email || r.Email || '',
      status: r.status || r['Subscription Status'] || 'Active',
      subscribedAt: r.subscribedAt || r.Timestamp || new Date().toISOString()
    };
  });
}

// ============================================================================
// SETTINGS
// ============================================================================

function getSettings() {
  var sheet = getOrCreateSheet(SHEETS.SETTINGS);
  var rows = getSheetObjects(sheet);
  var settings = {};

  for (var i = 0; i < rows.length; i++) {
    var key = rows[i].settingKey;
    var val = rows[i].settingValue;
    if (key) {
      try {
        settings[key] = JSON.parse(val);
      } catch(e) {
        settings[key] = val;
      }
    }
  }
  return settings;
}

function updateSettings(settingsObj) {
  var sheet = getOrCreateSheet(SHEETS.SETTINGS);
  var values = sheet.getDataRange().getValues();
  var existingKeys = {};
  var now = new Date().toISOString();

  for (var i = 1; i < values.length; i++) {
    var k = values[i][0];
    if (k) existingKeys[k] = i + 1; // row number
  }

  for (var key in settingsObj) {
    var valStr = typeof settingsObj[key] === 'object' ? JSON.stringify(settingsObj[key]) : String(settingsObj[key]);
    if (existingKeys[key]) {
      sheet.getRange(existingKeys[key], 2).setValue(valStr);
      sheet.getRange(existingKeys[key], 3).setValue(now);
    } else {
      sheet.appendRow([key, valStr, now]);
    }
  }

  return jsonResponse(true, 'Settings updated successfully.');
}

// ============================================================================
// SITE CONTENT
// ============================================================================

function getSiteContent() {
  var sheet = getOrCreateSheet(SHEETS.SITE_CONTENT);
  var rows = getSheetObjects(sheet);
  var content = {};

  for (var i = 0; i < rows.length; i++) {
    var key = rows[i].sectionKey;
    var jsonStr = rows[i].contentJson;
    if (key && jsonStr) {
      try {
        content[key] = JSON.parse(jsonStr);
      } catch(e) {
        content[key] = jsonStr;
      }
    }
  }
  return content;
}

function updateSiteContent(contentObj) {
  var sheet = getOrCreateSheet(SHEETS.SITE_CONTENT);
  var values = sheet.getDataRange().getValues();
  var existingKeys = {};
  var now = new Date().toISOString();

  for (var i = 1; i < values.length; i++) {
    var k = values[i][0];
    if (k) existingKeys[k] = i + 1;
  }

  for (var key in contentObj) {
    var jsonStr = JSON.stringify(contentObj[key]);
    if (existingKeys[key]) {
      sheet.getRange(existingKeys[key], 2).setValue(jsonStr);
      sheet.getRange(existingKeys[key], 3).setValue(now);
    } else {
      sheet.appendRow([key, jsonStr, now]);
    }
  }

  return jsonResponse(true, 'Site content updated successfully.');
}

// ============================================================================
// CATEGORIES
// ============================================================================

function getCategories() {
  var sheet = getOrCreateSheet(SHEETS.CATEGORIES);
  var rows = getSheetObjects(sheet);
  var serviceCategories = [];
  var galleryCategories = [];

  for (var i = 0; i < rows.length; i++) {
    if (rows[i].type === 'service' && rows[i].name) {
      serviceCategories.push(rows[i].name);
    } else if (rows[i].type === 'gallery' && rows[i].name) {
      galleryCategories.push(rows[i].name);
    }
  }

  return {
    serviceCategories: serviceCategories,
    galleryCategories: galleryCategories
  };
}

function updateCategories(serviceCategories, galleryCategories) {
  var sheet = getOrCreateSheet(SHEETS.CATEGORIES);
  // Clear existing and rewrite
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, 4).clearContent();
  }

  var now = new Date().toISOString();
  var rowsToAdd = [];

  if (serviceCategories && serviceCategories.length) {
    for (var i = 0; i < serviceCategories.length; i++) {
      rowsToAdd.push(['service', serviceCategories[i], i, now]);
    }
  }

  if (galleryCategories && galleryCategories.length) {
    for (var j = 0; j < galleryCategories.length; j++) {
      rowsToAdd.push(['gallery', galleryCategories[j], j, now]);
    }
  }

  if (rowsToAdd.length > 0) {
    sheet.getRange(2, 1, rowsToAdd.length, 4).setValues(rowsToAdd);
  }

  return jsonResponse(true, 'Categories updated successfully.');
}

// ============================================================================
// USERS MANAGEMENT (ADMIN)
// ============================================================================

function getUsersList() {
  var sheet = getOrCreateSheet(SHEETS.USERS);
  var rows = getSheetObjects(sheet);
  return rows.map(function(u) {
    return {
      uid: u.userId,
      userId: u.userId,
      fullName: u.fullName,
      email: u.email,
      phone: u.phone || '',
      role: isEmailAdmin(u.email) ? 'admin' : (u.role || 'user'),
      accountStatus: u.accountStatus || 'active',
      createdAt: u.createdAt
    };
  });
}

function updateUserStatus(userId, accountStatus, role) {
  var sheet = getOrCreateSheet(SHEETS.USERS);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === userId) {
      if (accountStatus !== undefined) values[i][7] = accountStatus; // col 8
      if (role !== undefined) values[i][6] = role; // col 7
      values[i][9] = new Date().toISOString(); // updatedAt
      sheet.getRange(i + 1, 1, 1, values[i].length).setValues([values[i]]);
      return jsonResponse(true, 'User updated successfully.');
    }
  }
  return jsonResponse(false, 'User not found.');
}

function deleteUser(userId) {
  var sheet = getOrCreateSheet(SHEETS.USERS);
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === userId) {
      sheet.deleteRow(i + 1);
      return jsonResponse(true, 'User deleted successfully.');
    }
  }
  return jsonResponse(false, 'User not found.');
}

// ============================================================================
// ADMIN DASHBOARD STATS
// ============================================================================

function getAdminDashboardStats() {
  var services = getServices();
  var gallery = getGallery();
  var reviews = getReviews(true);
  var enquiries = getEnquiries();
  var subscribers = getNewsletterSubscribers();
  var users = getUsersList();

  var pendingReviews = reviews.filter(function(r) { return r.status === 'pending'; }).length;
  var newEnquiries = enquiries.filter(function(e) { return e.status === 'New'; }).length;

  return {
    totalServices: services.length,
    totalGallery: gallery.length,
    totalReviews: reviews.length,
    pendingReviews: pendingReviews,
    totalEnquiries: enquiries.length,
    newEnquiries: newEnquiries,
    totalSubscribers: subscribers.length,
    totalUsers: users.length
  };
}

// ============================================================================
// UTILITY HELPERS
// ============================================================================

function getOrCreateSheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    initializeDatabase(false);
    sheet = ss.getSheetByName(name);
  }
  return sheet;
}

function safeText(val) {
  if (val === null || val === undefined) return '';
  var str = String(val).trim();
  if (str.length > 0 && (str.charAt(0) === '+' || str.charAt(0) === '=')) {
    return "'" + str;
  }
  return str;
}

function cleanCell(val) {
  if (typeof val === 'string' && val.indexOf("'") === 0) {
    return val.substring(1);
  }
  return val;
}

function getSheetObjects(sheet) {
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];

  var headers = data[0];
  var results = [];

  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    // Skip completely empty rows
    var hasContent = false;
    for (var k = 0; k < row.length; k++) {
      if (row[k] !== '') {
        hasContent = true;
        break;
      }
    }
    if (!hasContent) continue;

    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      var header = headers[j];
      if (header) {
        obj[header] = cleanCell(row[j]);
      }
    }
    results.push(obj);
  }

  return results;
}
