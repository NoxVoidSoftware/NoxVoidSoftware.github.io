const { esc, home, contactTopic } = require("./components.cjs");
const supportEmail = "support@collectly.cloud";
function support(products) {
  const options = products
    .map(
      (p) => `<option value="${esc(contactTopic(p))}">${esc(p.name)}</option>`,
    )
    .join("");
  return `<span class="legacy-anchor" id="contact" aria-hidden="true"></span><section class="contact" id="support" aria-labelledby="contact-title">
  <div class="wrap contact-layout">
    <div><p class="kicker">Studio support</p><h2 class="contact-title" id="contact-title">Questions about a product?</h2>
    <p>Tell us which tool you use and where you are getting stuck.</p>
    <p class="contact-email"><a href="mailto:${supportEmail}">${supportEmail}</a></p></div>
    <form class="support-form" id="contact-form" method="post" action="https://contact.clientstatus.cloud" novalidate>
      <div class="form-pair"><div><label for="contact-name">Your name</label>
      <input id="contact-name" name="name" type="text" required minlength="2" autocomplete="name" enterkeyhint="next" aria-describedby="hint-name" placeholder="Alex Morgan">
      <small id="hint-name">At least 2 characters.</small></div>
      <div><label for="contact-email">Work email</label>
      <input id="contact-email" name="email" type="email" required autocomplete="email" autocapitalize="none" spellcheck="false" enterkeyhint="next" aria-describedby="hint-email" placeholder="alex@company.com">
      <small id="hint-email">We’ll use this to reply.</small></div></div>
      <div><label for="contact-product">Product / topic of interest</label>
      <select id="contact-product" name="product"><option value="general">General inquiry / Studio</option>${options}</select></div>
      <div><label for="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows="4" required minlength="10" aria-describedby="hint-message" placeholder="Tell us what you’re trying to do."></textarea>
      <small id="hint-message">At least 10 characters.</small></div>
      <p class="form-help">We use your details only to reply to your message. See our <a href="${home("privacy.html")}">Privacy Policy</a>.</p>
      <div class="form-status" role="status" id="form-alert" aria-live="polite" aria-atomic="true"></div>
      <button class="button" type="submit" id="submit-btn" disabled>Send message</button>
      <noscript><p class="form-help">Enable JavaScript to send this form, or email us directly at <a href="mailto:${supportEmail}">${supportEmail}</a>.</p></noscript>
    </form>
  </div>
</section>`;
}
module.exports = { support };
