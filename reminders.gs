// Sunday reminder emails, sent from the Gmail account that runs this script.
// Put the real addresses in the Apps Script editor ONLY, never in this public repo.
const WALKERS = {
  'Fat Man': 'you@example.com',
  'Fit Man': 'friend1@example.com',
  'Captain Marvel': 'friend2@example.com',
};
const FORM_LINK = 'https://docs.google.com/forms/d/1IK33nGyi7rHBYAB4rwy5PoxfIYgVvu1Tmn23mdO_rjc/viewform';
const PAGE_LINK = 'https://jj2026outdoor.github.io/Fat-to-Fitchu/';
const FIRST_SUNDAY = '2027-01-10';
const LAST_SUNDAY = '2027-04-25';

// Run once to switch the reminders on. Running it again does not create duplicates.
function startReminders() {
  stopReminders();
  ScriptApp.newTrigger('sendReminders').timeBased()
    .onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(8).inTimezone('Europe/London').create();
}

function stopReminders() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'sendReminders')
    .forEach(t => ScriptApp.deleteTrigger(t));
}

// Sends one example to yourself only.
function testReminder() {
  send('Fat Man', Session.getEffectiveUser().getEmail());
}

function sendReminders() {
  const today = Utilities.formatDate(new Date(), 'Europe/London', 'yyyy-MM-dd');
  if (today < FIRST_SUNDAY || today > LAST_SUNDAY) return;
  Object.entries(WALKERS)
    .filter(([, email]) => !email.endsWith('@example.com'))
    .forEach(([name, email]) => send(name, email));
}

function send(name, email) {
  MailApp.sendEmail(email, 'Fat to Fitchu: log your week',
    'Morning ' + name + ',\n\n' +
    'Log your week once today\'s walking is done:\n' + FORM_LINK + '\n\n' +
    'See who is in front:\n' + PAGE_LINK + '\n\n' +
    'To stop these emails, just reply and say.');
}
