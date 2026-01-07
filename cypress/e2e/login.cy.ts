describe('Login E2E Test', () => {
  it('logs in the user successfully', () => {
    // Tell Cypress to watch the login API
    cy.intercept('POST', '/api/auth/login').as('loginCall');

    // 1. Open login page
    cy.visit('/login');

    // 2. Type email
    cy.get('input[type="email"]').type('stark@test.com');

    // 3. Type password
    cy.get('input[type="password"]').type('123456');

    // 4. Click login button
    cy.get('button[type="submit"]').click();

    // WAIT for API call + verify response
    cy.wait('@loginCall').its('response.statusCode').should('eq', 200);

    // 5. Verify redirect
    cy.location('pathname', { timeout: 10000 }).should('eq', '/showroom');
  });
});
