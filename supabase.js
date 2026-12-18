console.log("Supabase JavaScript is running!");

// Supabase connection
const SUPABASE_URL = "https://zovgiqlnpbcekigjeouq.supabase.co";
const SUPABASE_KEY = "YOUR_EXISTING_SUPABASE_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Booking form
const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const service = document.querySelector("#service").value;

        const message = document.querySelector(".form-message");
        const button = bookingForm.querySelector(
            'button[type="submit"]'
        );

        // Validate form
        if (!name || !email || !service) {
            message.textContent = "Please fill in all fields.";
            return;
        }

        message.textContent = "Sending...";

        if (button) button.disabled = true;

        try {

            // Save booking in Supabase
            const { data, error } = await supabaseClient
                .from("appointments")
                .insert([
                    {
                        name: name,
                        email: email,
                        service: service
                    }
                ])
                .select();

            if (error) {
                throw error;
            }

            if (data && data.length > 0) {

                message.textContent =
                    "Thank you! Your appointment request was received.";

                bookingForm.reset();

            } else {

                message.textContent =
                    "Booking could not be confirmed. Please try again.";

            }

        } catch (error) {

            console.error("Supabase error:", error);

            message.textContent =
                "Booking failed: " + error.message;

        } finally {

            if (button) {
                button.disabled = false;
            }

        }

    });

}