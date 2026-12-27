const SITE_KEY = "";

let token = "";
let widget = null;

export const captchaUkljucena = SITE_KEY !== "";
export const captchaToken = () => token || undefined;
export const resetCaptcha = () => {
    token = "";
    if (widget !== null) window.turnstile.reset(widget);
};

if (captchaUkljucena) {
    const forma = document.querySelector("form");
    const okvir = document.createElement("div");
    forma.querySelector("button").before(okvir);

    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.onload = () => {
        widget = window.turnstile.render(okvir, {
            sitekey: SITE_KEY,
            callback: t => { token = t; },
            "expired-callback": () => { token = ""; }
        });
    };
    document.head.appendChild(s);
}
