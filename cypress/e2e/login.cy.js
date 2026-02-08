describe('Login flow', () => {
    it('logs in successfully', () => {
      cy.visit('http://localhost:5173')
  
      cy.get('[data-cy=email-input]').type('test@test.com')
      cy.get('[data-cy=password-input]').type('123456')
      cy.get('[data-cy=login-button]').click()
  
      cy.get('[data-cy=dashboard-heading]')
        .should('contain', 'Welcome to Dashboard')
    })
  
    it('shows error on invalid login', () => {
      cy.visit('http://localhost:5173')
  
      cy.get('[data-cy=email-input]').type('wrong@test.com')
      cy.get('[data-cy=password-input]').type('wrong')
      cy.get('[data-cy=login-button]').click()
  
      cy.contains('Invalid credentials')
    })
  })
  