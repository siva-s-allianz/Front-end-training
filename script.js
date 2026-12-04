
$(document).ready(function () {

    $("#accountForm").validate({

        rules: {
            customerName: {
                required: true
            },

            email: {
                required: true,
                email: true
            },

            balance: {
                required: true,
                number: true,
                min: 1
            },

            accountNumber: {
                required: true,
                digits: true,
                minlength: 6
            }
        },

        messages: {
            customerName: "Enter the customer name",
            email: "Enter a valid email",
            balance: "Balance must be greater than zero",
            accountNumber: "Enter at least 6 digits"
        },

        submitHandler: function (form) {

            const name = $("#customerName").val().trim();
            const email = $("#email").val().trim();
            const balance = Number($("#balance").val());
            const accountNumber = $("#accountNumber").val().trim();

            $("#result").empty();

            $("<h3>")
                .text("Bank Account Created Successfully!")
                .appendTo("#result");

            $("<p>")
                .text("Customer: " + name)
                .appendTo("#result");

            $("<p>")
                .text("Email: " + email)
                .appendTo("#result");

            $("<p>")
                .text("Balance: ₹" + balance)
                .appendTo("#result");

            $("<p>")
                .text("Account Number: " + accountNumber)
                .appendTo("#result");

            return false;
        }

    });

});
