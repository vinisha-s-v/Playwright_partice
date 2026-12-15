// Import test and expect from Playwright Test Library
import { test, expect } from '@playwright/test';

// Import ImapFlow to establish an IMAP connection with Gmail
import { ImapFlow } from 'imapflow';

// Import simpleParser to convert raw email data into readable content
import { simpleParser } from 'mailparser';

/*
Follow these steps to generate a Gmail App Password:

1. Open Google Account Security.
2. Enable 2-Step Verification.
3. Open Google App Passwords.
4. Generate a new App Password.
5. Copy the generated 16-character password.

Use a securely stored credential instead of hardcoding it.
*/


// Create an asynchronous function to retrieve OTP from Gmail
// sentAt represents the timestamp when the OTP request was initiated
async function getOTP(sentAt) {

    // Create an ImapFlow client with Gmail server configuration
    const client = new ImapFlow({

        // Gmail IMAP server address
        host: 'imap.gmail.com',

        // Port 993 is used for secure IMAP communication
        port: 993,

        // Enable secure TLS connection
        secure: true,

        // Provide Gmail authentication credentials
        auth: {

            // Gmail account from which the OTP email will be retrieved
            user: 'niranjanaobsqura@gmail.com',

            // Gmail App Password
            pass: 'lacf rnob nzrg xaha'
        }
    });

    // Establish a connection with the Gmail IMAP server
    await client.connect();

    // Print a message after successful Gmail connection
    console.log('Connected to Gmail');

    // Access the Gmail Inbox and acquire a mailbox lock
    const lock = await client.getMailboxLock('INBOX');

    // Use try-finally to ensure mailbox resources are released
    try {

        // Set the maximum waiting time to 90 seconds
        // Date.now() returns the current timestamp in milliseconds
        const timeout = Date.now() + 90000;

        // Continue searching until the OTP is found or timeout is reached
        while (Date.now() < timeout) {

            // Search Gmail for emails received since 24 hours before sentAt
            // Number of milliseconds in 24 hours.
            const twentyFourHours = 24 * 60 * 60 * 1000;

            // UID mode returns unique email identifiers instead of sequence numbers
            //Date.now() returns milliseconds
            const messages = await client.search(
                { since: new Date(sentAt - twentyFourHours) },
                { uid: true }
            );

            // Display the number of matching emails found in Gmail
            console.log('Emails found:', messages.length);

            // Reverse the email UID array to inspect newer UIDs first
            for (const uid of messages.reverse()) {

            // Fetch an individual email using its unique identifier
            // source: true retrieves the complete raw email content
            // uid: true tells ImapFlow to interpret the identifier as a UID
            // fetchOne() is an ImapFlow method used to retrieve a single email from the currently selected mailbox
                const message = await client.fetchOne(
                    uid,
                    { source: true },
                    { uid: true }
                );

                // Check whether the email or its raw source is unavailable
                // continue skips the current email and moves to the next one
                if (!message?.source) {
                    continue;
                }

                // Parse raw email source into a readable JavaScript object
                const email = await simpleParser(message.source);

                // Display the subject of the current email
                console.log('Checking email:', email.subject);

                // Display the sender's email address or display name
                console.log('From:', email.from?.text);

                // Display the email date
                console.log('Date:', email.date);

                // Ignore emails received before the OTP request
                if (
                    !email.date || // Check whether the email date exists
                    email.date.getTime() < sentAt - 30000 // Allow a 30-second timing difference
                ) {

                    // Skip this email and inspect the next one
                    continue;
                }

                // Read both plain-text and HTML versions of the email
                const body = [

                    // Get plain-text email content
                    // If unavailable, use an empty string
                    email.text || '',

                    // Check whether HTML email content is available
                    typeof email.html === 'string'

                        // Remove HTML tags and retain readable email content
                        ? email.html.replace(/<[^>]*>/g, ' ')

                        // If HTML content is unavailable, use an empty string
                        : ''

                // Combine plain-text and HTML content using a newline
                ].join('\n');

                // Display the combined email content for debugging
                console.log('Email body:', body);

                // Search the email body for the required six-digit OTP
                const match = body.match(

                    // Regular expression for the PlaywrightPractice email format
                    // (\d{6}) captures exactly six digits as the OTP
                    /Your\s+PlaywrightPractice\s+verification\s+code\s+is\s*(\d{6})\s*\.\s*It\s+expires\s+in\s*\d+\s*seconds/i
                );

                // Check whether the regular expression found a matching OTP
                if (match) {

                    // Display the extracted OTP
                    console.log('OTP received:', match[1]);

                    // Return the OTP to the calling Playwright test
                    // match[1] contains the six-digit captured value
                    return match[1];
                }
            }

            // Display a message when the OTP has not yet been found
            console.log('Waiting for OTP email...');

            // Wait for 3 seconds before searching Gmail again
            await new Promise(resolve =>

                // setTimeout resolves the Promise after 3000 milliseconds
                setTimeout(resolve, 3000)
            );
        }

        // Throw an error if the OTP is not found within 90 seconds
        throw new Error('OTP email not received within 90 seconds');

    } finally {

        // Release the Gmail Inbox mailbox lock
        lock.release();

        // Disconnect the client from Gmail
        // This executes even when the OTP is successfully returned
        await client.logout();
    }
}


// Define a Playwright test to retrieve OTP from Gmail and verify it
test('Read OTP from Gmail and verify', async ({ page }) => {

    // Set the maximum execution time of the entire test to 120 seconds
    test.setTimeout(120000);

    // Navigate to the OTP testing website
    // The URL fragment directs the browser to the Real Email OTP section
    await page.goto(
        'https://playwrightautomation.com/otp-lab.html#journey-realemail'
    );

    // Locate the Real Email OTP section using its HTML ID
    const realEmailSection = page.locator('#journey-realemail');

    // Scroll the page until the Real Email OTP section is visible
    await realEmailSection.scrollIntoViewIfNeeded();

    // Scroll down by approximately 300 pixels
    await page.mouse.wheel(0, 300);

    // Locate the email input using its placeholder text
    // Fill the Gmail address to which the OTP should be sent
    await realEmailSection
        .getByPlaceholder('your-real-inbox@example.com')
        .fill('niranjanaobsqura@gmail.com');

    // Capture the current timestamp before requesting the OTP
    // This timestamp helps identify emails generated by this test execution
    const sentAt = Date.now();

    // Locate and click the Send Real Email button
    // This triggers the website to send an OTP to the specified Gmail address
    await realEmailSection
        .getByRole('button', { name: 'Send Real Email' })
        .click();

    // Wait until the website displays the OTP dispatch confirmation
    // Allow a maximum of 15 seconds for the confirmation to appear
    await expect(
        realEmailSection.getByText(/Dispatched to/)
    ).toBeVisible({ timeout: 15000 });

    // Call the custom getOTP() function and pass the captured timestamp
    // Wait until the function retrieves and returns the OTP from Gmail
    const otp = await getOTP(sentAt);

    // Display the OTP retrieved from Gmail for debugging
    console.log('Retrieved OTP:', otp);

    // Scroll down by approximately 200 pixels to reach the OTP input
    await page.mouse.wheel(0, 200);

    // Locate the OTP input field using its placeholder
    // Enter the dynamically retrieved OTP into the input field
    await realEmailSection
        .getByPlaceholder('000000')
        .fill(otp);


    // Locate the Verify button using its accessible role and exact name
    // Click the button to submit the entered OTP
    await realEmailSection
        .getByRole('button', { name: 'Verify', exact: true })
        .click();

    // Validate that the successful OTP verification message is visible
    await expect(
        realEmailSection
            .getByTestId('otp-real-verify-success')
            .getByText('✓ Code verified')
    ).toBeVisible();

// Close the Playwright test definition
});