describe('Vehicle Detail Page E2E', () => {
  it('opens vehicle detail page using View Details button', () => {
    cy.login();

    cy.visit('/showroom');

    cy.contains('button', 'View Details', { timeout: 10000 }).should('exist').first().click();

    cy.location('pathname').should('match', /\/vehicle\/\d+/);

    cy.get('.vehicle-title').should('exist');
  });
});
