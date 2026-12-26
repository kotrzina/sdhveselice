const PATH = '/clanek/strasidelny-les-2026/'
const {Keys} = Cypress.Keyboard

const dialog = () => cy.get('[role="dialog"]')
const counter = text => cy.get('.lightbox-counter').should('have.text', text)

/**
 * Before hydration a click on a photo follows the link to the image file. So keep sending clicks whose default action
 * is blocked at the window until the lightbox handles one, then close it again and leave the page as it was.
 */
function visitHydrated() {
    cy.visit(PATH)
    cy.window().then(win => {
        let handled = false
        const guard = e => {
            handled = e.defaultPrevented
            e.preventDefault()
        }
        win.addEventListener('click', guard)
        cy.get('.gallery a').first().should($link => {
            if (!handled) {
                $link[0].dispatchEvent(new win.MouseEvent('click', {bubbles: true, cancelable: true, view: win}))
            }
            expect(handled, 'click handled by the lightbox').to.equal(true)
        }).then(() => win.removeEventListener('click', guard))
    })
    dialog().should('be.visible')
    cy.press(Keys.ESC)
    dialog().should('not.exist')
}

function swipe(from, to) {
    const touch = ([clientX, clientY]) => ({clientX, clientY})
    dialog().trigger('touchstart', {touches: [touch(from)], changedTouches: [touch(from)]})
    dialog().trigger('touchend', {touches: [], changedTouches: [touch(to)]})
}

describe('lightbox', () => {
    beforeEach(() => {
        visitHydrated()
    })

    it('opens on click with focus on the close button', () => {
        cy.get('.gallery a').first().click()
        dialog().should('be.visible').and('have.attr', 'aria-modal', 'true')
        counter('1 / 18')
        cy.get('.lightbox-image').should('have.attr', 'alt', 'Fotka 1 z 18')
        cy.focused().should('have.attr', 'aria-label', 'Zavřít')
        cy.location('pathname').should('eq', PATH)
    })

    it('moves with the arrow keys and wraps around', () => {
        cy.get('.gallery a').first().click()
        cy.press(Keys.RIGHT)
        counter('2 / 18')
        cy.press(Keys.LEFT)
        cy.press(Keys.LEFT)
        counter('18 / 18')
    })

    it('closes on Escape and returns focus to the photo', () => {
        cy.get('.gallery a').first().click()
        dialog().should('be.visible')
        cy.press(Keys.ESC)
        dialog().should('not.exist')
        cy.get('.gallery a').first().should('have.focus')
    })

    it('closes on a click on the background, not on the image', () => {
        cy.get('.gallery a').first().click()
        cy.get('.lightbox-image').click()
        dialog().should('be.visible')
        dialog().click('bottomLeft')
        dialog().should('not.exist')
    })

    it('keeps Tab inside the dialog', () => {
        cy.get('.gallery a').first().click()
        for (const label of ['Předchozí', 'Další', 'Zavřít']) {
            cy.press(Keys.TAB)
            cy.focused().should('have.attr', 'aria-label', label)
        }
    })

    it('changes the photo on a horizontal swipe and ignores the click after it', () => {
        cy.viewport(390, 844)
        cy.get('.gallery a').first().click()
        swipe([300, 400], [100, 410])
        dialog().click('bottomLeft')
        counter('2 / 18')
        swipe([100, 400], [300, 410])
        counter('1 / 18')
        swipe([300, 300], [240, 400])
        counter('1 / 18')
    })

    it('links every photo to its file', () => {
        cy.get('.gallery a').should('have.length', 18).eq(2)
            .should('have.attr', 'aria-label', 'Zvětšit fotku 3 z 18')
            .and('have.attr', 'href').and('match', /\/3\.webp$/)
    })
})
