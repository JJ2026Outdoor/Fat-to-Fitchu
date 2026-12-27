// Paste into script.google.com, change NAMES, then Run once.
function makeForm() {
  const NAMES = ['Fat Man', 'Fit Man', 'Captain Marvel']; // use nicknames
  const form = FormApp.create('Fat to Fitchu - weekly log');
  form.addListItem().setTitle('Name').setChoiceValues(NAMES).setRequired(true);
  form.addDateItem().setTitle('Week ending (Sunday)').setRequired(true);
  const number = (title, max) => form.addTextItem().setTitle(title).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireNumberBetween(0, max).build());
  number('Steps this week', 500000);
  number('Metres climbed this week', 10000);
  number('Longest activity (hours)', 24);
  number('Distance this week (km)', 1000);
  const sheet = SpreadsheetApp.create('Fat to Fitchu - data');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  Logger.log('Form: ' + form.getPublishedUrl());
  Logger.log('Sheet: ' + sheet.getUrl());
}
