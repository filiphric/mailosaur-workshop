it("should send sms to the phone number", () => {
  cy.visit("/");
  cy.contains("SMS Login").click();
  // cy.get("input[name='email']").type("filip@9rnhbudi.mailosaur.io");
  // cy.contains("Send Magic Link").click();

  // cy.mailosaurGetMessage("9rnhbudi", {
  //   sentTo: "filip@9rnhbudi.mailosaur.io",
  // }).then( ( message ) => {
  //   const link = message.html?.links?.[0]?.href;

  //   if (link) {
  //     cy.visit(link);
  //   } else {
  //     throw new Error("No link found in email");
  //   }

  // });

  cy.contains("Authentication Successful!").should("be.visible");
});