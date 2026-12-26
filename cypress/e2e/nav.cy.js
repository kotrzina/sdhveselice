function testNav(nav, active) {
    cy.get('.navbar-nav a').contains(nav).should(active ? 'have.class' : 'not.have.class', 'active')
}

describe('navigation', () => {
    it('test all menu buttons', () => {
        cy.visit('/')
        const navs = [
            'Novinky',
            'Výbor',
            'Závody',
            'Kontakty',
            'Kalendář',
            'Fotoarchiv',
        ]

        navs.map(nav => {
            cy.get('.navbar-nav a').contains(nav).click()
            navs.map(button => {
                testNav(button, nav === button)
            })
        })
    })

    it('test article', () => {
        cy.visit('/clanek/beh-na-historickych-lyzich-2018/')
        testNav('Novinky', true)
        testNav('Výbor', false)
        testNav('Závody', false)
        testNav('Kontakty', false)
        testNav('Kalendář', false)
        testNav('Fotoarchiv', false)
    })

    it('test brand link', () => {
        cy.visit('/novinky/1/')
        cy.get('.navbar-brand').contains('SDH').click()
        cy.url().should('eq', Cypress.config().baseUrl + '/')
    })

    it('marks only the active item with aria-current', () => {
        cy.visit('/kontakty/')
        cy.get('.navbar-nav a[aria-current]')
            .should('have.length', 1)
            .and('have.attr', 'aria-current', 'page')
            .and('contain.text', 'Kontakty')
    })

    it('fits the menu on one line at 1200 px', () => {
        cy.viewport(1200, 900)
        cy.visit('/')
        cy.get('.navbar-toggler').should('not.be.visible')
        cy.get('.navbar-nav a').should($links => {
            expect($links).to.have.length(7)
            const offsets = [...$links].map(link => link.offsetTop)
            expect(new Set(offsets).size, `offsetTop values ${offsets}`).to.equal(1)
        })
    })

    it('collapses the menu under the toggler at 1000 px', () => {
        cy.viewport(1000, 900)
        cy.visit('/')
        cy.contains('.navbar-nav a', 'Kontakty').should('not.be.visible')
        cy.get('.navbar-toggler').should('be.visible').click()
        cy.contains('.navbar-nav a', 'Kontakty').should('be.visible')
    })

    it('shows the Czech 404 page for an unknown URL', () => {
        cy.visit('/neexistuje/', {failOnStatusCode: false})
        cy.get('h1').should('have.text', 'Stránka nenalezena')
    })
})
