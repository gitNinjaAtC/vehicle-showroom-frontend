describe('Showroom Page E2E', () => {
  it('loads vehicle list', () => {
    cy.login();

    cy.visit('/showroom');

    cy.get('.vehicle-card', { timeout: 10000 }).should('have.length.at.least', 1);
  });
});
