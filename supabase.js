console.log("Supabase JavaScript is running!");

const SUPABASE_URL = "https://zovgiqlnpbcekigjeouq.supabase.co";
const SUPABASE_KEY = "sb_publishable_WJuaxwcgchcHRx2AutNSUA_piOkc3l2";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
    bookingForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const service = document.querySelector("#service").value;

        const message = document.querySelector(".form-message");
        message.textContent = "Sending...";

        const { error } = await supabaseClient
            .from("appointments")
            .insert([{ name, email, service }]);

        if (error) {
            console.error("Supabase error:", error);
            message.textContent = "Something went wrong. Please try again.";
        } else {
            message.textContent = "Thank you! Your appointment request was received.";
            bookingForm.reset();
        }
    });
}