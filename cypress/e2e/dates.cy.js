describe('article dates', () => {
    it('shows the publish date under the article title', () => {
        cy.visit('/clanek/strasidelny-les-2026/')
        cy.get('time[datetime="2026-10-03"]').should('contain.text', 'října 2026')
    })

    it('shows no date on a race article', () => {
        cy.visit('/zavody/')
        cy.contains('a', 'Závody ve Veselici 2010').click()
        cy.get('h1').should('contain.text', 'Závody ve Veselici 2010')
        cy.get('time').should('not.exist')
    })

    it('shows a date for every article in the news list', () => {
        cy.visit('/novinky/1/')
        cy.get('time').should('have.length', 10)
    })
})
