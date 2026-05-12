const SUPABASE_URL = "https://mtqtucwkcmsvtxilgrfw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_uzEPVjqYW_beCsHLr8vhgg_GsNRHTh2";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");

bookingForm.addEventListener("submit", async (e) => {

    e.preventDefault();


    const full_name = document.getElementById("full_name").value;
    const email = document.getElementById("email").value;
    const service_type = document.getElementById("service_type").value;
    const booking_date = document.getElementById("booking_date").value;
    const time_slot = document.getElementById("time_slot").value;
    const status = document.getElementById("status").value;



    const { error } = await supabaseClient
        .from("appbooking")
        .insert([
            {
                full_name: full_name,
                email: email,
                service_type: service_type,
                booking_date: booking_date,
                time_slot: time_slot,
                status: status
            }
        ]);

    if (error) {

        message.style.color = "red";
        message.innerText = "Booking failed!";

        console.log(error);

    } else {

        message.style.color = "green";
        message.innerText = "Appointment booked successfully!";

        bookingForm.reset();

    }

});