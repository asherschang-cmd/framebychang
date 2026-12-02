/**
 * Builds the FramebyChang "Request a session" Google Form and a Google Sheet that collects the answers.
 * Run it ONCE at script.google.com. Running it again makes a second, duplicate form.
 *
 * Package names here have no prices on purpose: prices live on the website only,
 * so a price change never has to be made in two places.
 */
function createRequestForm() {
  // 1. Make the form and its intro text.
  var form = FormApp.create('FramebyChang: Request a session');
  form.setDescription(
    'Pick a package and a few dates that work. I will text you within a day to lock in a time. ' +
    'Packages and prices: see the website.'
  );
  form.setConfirmationMessage('Thanks! I got your request and will text you within a day.');
  form.setCollectEmail(false); // don't require a Google sign-in or email to book

  // 2. The questions, in order. setRequired(true) means the form won't submit without it.
  form.addTextItem().setTitle('Your name').setRequired(true);
  form.addTextItem().setTitle('Phone number (for texting)').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Type of shoot')
      .setChoiceValues(['Graduation', 'Couples']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Package')
      .setChoiceValues(['Mini', 'Classic', 'Full (graduation only)', 'Not sure yet'])
      .setRequired(true);
  form.addParagraphTextItem().setTitle('Preferred dates and times (list 2 or 3)').setRequired(true);
  form.addParagraphTextItem().setTitle('Anything else? (locations, number of people, ideas)');
  form.addMultipleChoiceItem()
      .setTitle('May FramebyChang share photos from your session on the website and Instagram?')
      .setChoiceValues(['Yes', 'No']).setRequired(true);

  // 3. Send every answer to a new Google Sheet in your Drive.
  var sheet = SpreadsheetApp.create('FramebyChang session requests');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  // 4. Make sure the form is open to the public. (setPublished exists only in newer
  //    versions of Apps Script, so we check for it first.)
  if (typeof form.setPublished === 'function') { form.setPublished(true); }
  form.setAcceptingResponses(true);

  // 5. Print the links. View them under "Execution log" at the bottom of the editor.
  Logger.log('PUBLIC FORM LINK (put this on the website): ' + form.getPublishedUrl());
  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Responses sheet: ' + sheet.getUrl());
}
