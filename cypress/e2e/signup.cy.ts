describe('Signup E2E Test', () => {
  it('creates a new user successfully', () => {
    const email = `user${Date.now()}@test.com`;

    cy.intercept('POST', '/api/auth/signup').as('signup');

    cy.visit('/signup');

    cy.get('input[formControlName="fullName"]').type('Test User');
    cy.get('input[formControlName="email"]').type(email);
    cy.get('input[formControlName="password"]').type('Test@123');
    cy.get('input[formControlName="confirmPassword"]').type('Test@123');

    cy.get('input[formControlName="terms"]').check();

    cy.contains('button', 'Register').click();

    // API success
    cy.wait('@signup').its('response.statusCode').should('eq', 200);

    // Redirect after signup
    cy.location('pathname').should('eq', '/login');

    // Login
    // cy.get('input[type="email"]').type(email);
    // cy.get('input[type="password"]').type('Test@123');
    // cy.contains('button', 'Login').click();

    // cy.location('pathname').should('eq', '/showroom');

    // cy.contains('button', 'View Details', { timeout: 10000 }).should('exist').first().click();

    // cy.location('pathname').should('match', /\/vehicle\/\d+/);

    // cy.get('.vehicle-title').should('exist');
  });
});
