/**
 * MedScan AI — Authentication Agent
 * Manages user sessions, login, and logout.
 * 
 * NOTE: For this prototype, we use a mock provider. 
 * This can be swapped for Supabase/Firebase in production.
 */

class AuthAgent {
  constructor() {
    this.sessionKey = 'medscan_session';
    this.mockUser = {
      id: 'MS9924',
      name: 'Dr. Rahul Kumar',
      role: 'Head Clinician',
      hospital: 'DeepMind General Cardiology'
    };
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return !!sessionStorage.getItem(this.sessionKey);
  }

  /**
   * Mock Login Logic
   */
  login(id, password) {
    return new Promise((resolve, reject) => {
      // Simulate network delay
      setTimeout(() => {
        // MOCK VALIDATION: Any non-empty values pass for this demo
        if (id && password && password.length >= 4) {
          const sessionData = {
            userId: id,
            loginTime: new Date().toISOString(),
            user: this.mockUser
          };
          sessionStorage.setItem(this.sessionKey, JSON.stringify(sessionData));
          resolve(sessionData);
        } else {
          reject(new Error('Invalid Medical ID or Password'));
        }
      }, 800);
    });
  }

  /**
   * Logout Logic
   */
  logout() {
    sessionStorage.removeItem(this.sessionKey);
    // Force a clean state reload
    window.location.reload();
  }

  /**
   * Get Current User Details
   */
  getUser() {
    const session = sessionStorage.getItem(this.sessionKey);
    if (!session) return null;
    try {
      return JSON.parse(session).user;
    } catch (e) {
      return null;
    }
  }
}

export const authAgent = new AuthAgent();
