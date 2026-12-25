describe('Tools Group By Menu', () => {
  it('should display the Language button without clipping on mobile', () => {
    cy.viewport(375, 812);
    cy.visit('http://localhost:3000/tools');

    cy.contains('button[value="languages"]', /^Language$/)
      .should('be.visible')
      .should(($button) => {
        const button = $button[0];
        const container = button.parentElement!;

        expect(container.scrollWidth)
          .to.be.at.most(container.clientWidth);

        expect(button.getBoundingClientRect().right)
          .to.be.at.most(container.getBoundingClientRect().right);
      });
  });
});