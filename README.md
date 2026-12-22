# Margins

Edit the HTML files on GitHub with the pencil button. Choose **Commit changes** to publish to Pages from main. Check the Actions tab for deployment progress. To undo a change, restore the previous file contents from History and commit again.

| Page | File |
| --- | --- |
| Home | [index.html](index.html) |
| Screening RSVP | [screening-rsvp/index.html](screening-rsvp/index.html) |
| The Laboratory | [laboratory/index.html](laboratory/index.html) |
| About | [about/index.html](about/index.html) |
| Original story | [3/index.html](3/index.html) |
| San Francisco | [volume1sf/index.html](volume1sf/index.html) |
| New York City | [volume2nyc/index.html](volume2nyc/index.html) |

Change the text between tags. Link destinations are in href attributes. Replace images in media with files of the same name or upload new ones and update the src attributes. Shared styles are in margins.css. Navigation is in each page. Keep file names lowercase. Only upload public material.

For a local preview run `python3 -m http.server 8000` from this directory and open http://localhost:8000/.

Home, About, Laboratory and Screening RSVP use one responsive layout. The two volumes and original story use separate mobile and desktop sections. Edit both sections there when replacing shared copy or images. Keep the existing widths and check for overflow after changing longer passages. The Library opens with a click. The desktop image swaps are in margins.css and the scroll colors are in layout.js. Fonts and their licenses are in fonts/.

## Screening RSVP

Edit [screening-rsvp/index.html](screening-rsvp/index.html) for the public date and venue. The matching calendar file is [shanghai-cut.ics](screening-rsvp/shanghai-cut.ics). It uses local wall time until a venue and time zone are confirmed. Keep the date in [screen.js](screening-rsvp/screen.js) in sync. The RSVP opens a draft addressed to the Margins inbox. The visitor must send it and Margins must reply to confirm. No guest data is stored in this repository.
