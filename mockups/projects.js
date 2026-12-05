// Shared project data for the three mockups. `call` is a broad Dewey class number.
window.PROJECTS = (() => {
  const local = (n) => `../assets/projects/${n}.jpg`;
  const shot = (n) => `shots/${n}.png`;
  const gh = (n) => `https://melvinvarghese.github.io/${n}/`;
  return [
    { id: 'pusthakam', name: 'Pusthakam', call: '025', url: gh('Pusthakam'), img: shot('pusthakam'), desc: 'Offline library software for cataloguing, circulation, members and barcodes. Version 0.1 is in testing.' },
    { id: 'toolkit', name: 'Library Toolkit', call: '025.02', url: gh('Library-Toolkit'), img: shot('library-toolkit'), desc: 'Free browser tools for librarians: barcodes, ISBN barcodes and spine labels.' },
    { id: 'ddc', name: 'DDC Number Checker', call: '025.431', url: gh('ddc-number-checker'), img: shot('ddc'), desc: 'Dewey Decimal suggestions from a title, subject, author or ISBN.' },
    { id: 'frame', name: 'Frame by Frame', call: '791.43', url: gh('letterboxd-profile-analyzer'), img: local('frame-by-frame'), desc: 'Turns your Letterboxd export into a film diary and analytics dashboard.' },
    { id: 'taleatlas', name: 'TaleAtlas', call: '398.2', url: gh('TaleAtlas'), img: local('taleatlas'), desc: 'An illustrated storybook of folktales from around the world.' },
    { id: 'mixtape', name: 'Mixtape', call: '782.42', url: gh('mixtape'), img: shot('mixtape'), desc: 'The songs I come back to, with artist, album and lyricist pages and a player.' },
    { id: 'wonder', name: 'Little Wonder', call: '031.02', url: gh('Little-Wonder'), img: local('little-wonder'), desc: 'A daily reading room across philosophy, literature, history, nature and science.' },
    { id: 'prompts', name: 'Writing Prompts', call: '808.3', url: gh('writing-prompts'), img: local('writing-prompts'), desc: 'Genre filters, story seeds and writing timers.' },
    { id: 'thought', name: 'Awesome Thought Experiments', call: '101', url: gh('awesome-thought-experiments'), img: local('awesome-thought-experiments'), desc: 'Thought experiments, paradoxes and puzzles with guided reading paths.' },
    { id: 'feynman', name: 'Feynman Learning Companion', call: '371.3', url: gh('Feynman-Learning-Companion'), img: shot('feynman'), desc: 'An agent skill for learning by explaining simply and finding the gaps.' },
    { id: 'breathe', name: 'Breathe', call: '613.192', url: gh('Breathe'), img: shot('breathe'), desc: 'Guided breathing exercises for everyday moments.' },
    { id: 'message', name: 'Message from God', call: '242', url: gh('Message-from-God'), img: local('message-from-god'), desc: 'Quiet messages about hope, peace, courage and kindness.' },
    { id: 'dictionary', name: 'English–Malayalam Dictionary', call: '423.948', url: 'https://github.com/melvinvarghese/English-to-Malayalam-Dictionary-for-Calimob', img: null, desc: 'An offline dictionary packaged for the CaliMob ebook reader.' },
    { id: 'commonplace', name: 'Commonplace', call: '028', url: 'https://github.com/melvinvarghese/Commonplace-Reader', img: null, desc: 'A concept for an Android reading and commonplace-book app.' },
    { id: 'wordhunt', name: 'Word Hunt', call: '793.73', url: gh('word-hunt'), img: local('word-hunt'), desc: 'A word search game with 5,000 puzzles and a daily challenge.' },
    { id: 'red', name: 'Don’t Touch Red', call: '794.8', url: gh('Don-t-Touch-Red'), img: local('dont-touch-red'), desc: 'Guide a cyan square through red gates and beat your high score.' },
    { id: 'qrify', name: 'QRify', call: '006.424', url: gh('QRify'), img: local('qrify'), desc: 'Private QR codes for links, Wi-Fi, email, phone numbers and contacts.' },
    { id: 'palette', name: 'Palette Postcards', call: '752', url: gh('Palette-Postcards'), img: local('palette-postcards'), desc: 'Turns a photo into a colour-palette postcard.' },
    { id: 'torrent', name: 'Torrent to Magnet Converter', call: '004.67', url: gh('Torrent-to-Magnet-Converter'), img: local('torrent-to-magnet'), desc: 'Makes magnet links from torrent files in your browser, without uploading them.' }
  ];
})();
