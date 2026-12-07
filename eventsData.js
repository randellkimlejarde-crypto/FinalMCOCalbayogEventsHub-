 // Categories used to filter events
export const categories = ['All', 'Music', 'Culture', 'Sports'];

// List of sample events displayed in the application
export const initialEventsData = [

  // First event: Miss Hadang Festival Queen
  {
    id: '1', // Unique ID of the event
    name: 'Miss Hadang Festival Queen', // Event name
    date: 'September 3, 2026', // Date displayed to userss
    venue: 'Calbayog City Sports Center', // Location of the event
    price: 'PHP 100', // Ticket price displayed as text
    numericPrice: 100, // Ticket price used for calculations
    category: 'Culture', // Category of the event
    image: 'https://scontent.fcyp1-1.fna.fbcdn.net/v/t39.30808-6/649470608_25863124989977270_179900370793505387_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=ddUCjj-_rzEQ7kNvwEKTUj4&_nc_oc=AdoW6OqIhFWXSgd6N7-Ur0QVSMT9YQFWWOGQB9Co-DEP9UiavLYMJDKCaDhM7KD88sY&_nc_zt=23&_nc_ht=scontent.fcyp1-1.fna&_nc_gid=OFueNI5t-VHZp6ROdVZrIw&_nc_ss=7b3a8&oh=00_AQWutk1r18yk987_bNz_bINWKaTD06CZ3k7u52PPefIZOA&oe=6B13225B', // Event image
    accentColor: '#0066FF', // Blue theme color
  },

  // Second event: 2nd Calbayog Open Invitational Basketball
  {
    id: '2', // Unique ID
    name: '2nd Calbayog Open Invitational Basketball', // Event name
    date: 'October 1, 2026', // Event date
    venue: 'Calbayog City Sports Center', // Event location
    price: 'PHP 50', // Displayed ticket price
    numericPrice: 50, // Price used for calculations
    category: 'Sports', // Sports category
    image: 'https://scontent.fceb2-2.fna.fbcdn.net/v/t39.99422-6/820543181_1349313160607771_7293955617629052308_n.png?stp=dst-jpg_tt6&cstp=mx843x1264&ctp=p526x296&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHqHKA6GB0F_CK57fBStmET7oXfJXavvbruhd8ldq-9ukR0oMgFSzcROgHiy_lnNBhvzgdagumjpL-LHdGcrXrr&_nc_ohc=RB8byBTWJUkQ7kNvwE4G8i5&_nc_oc=AdpeWBY4iTLy8DVtPJ512oWE4SmTzaC2a_8cPyIw6228rQ1I_uX2jIEKM_SFvQjchkI&_nc_zt=14&_nc_ht=scontent.fceb2-2.fna&_nc_gid=P6ul2SLgnBGKT367ps-3gw&_nc_ss=7b3a8&oh=00_AQWQUUmYmk5JXTYsztoiRqU0k9L30JYVGLRUtjC-cmLscQ&oe=6B146731', // Event image
    accentColor: '#0066FF', // Purple theme color
  },

  // Third event: Weekend Acoustic Night
  {
    id: '3', // Unique ID
    name: 'Weekend Acoustic Night', // Event name
    date: 'November 28, 2026', // Event date
    venue: 'Brgy. Rawis Magsaysay Extension Calbayog City', // Event location
    price: 'PHP 30', // Displayed ticket price
    numericPrice: 30, // Price used for calculations
    category: 'Music', // Music category
    image: 'https://scontent.fceb2-2.fna.fbcdn.net/v/t39.30808-6/932517313_122109363014492824_9088614276720970580_n.jpg?stp=dst-jpg_tt6&cstp=mx736x921&ctp=s736x921&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGrzhHF8vdpLiXDKPHURWzS_zArKI2aGp__MCsojZoan7MCxcJE1icShk_YWurX3oYrXX2lZr7Rs5N_M746ai7N&_nc_ohc=IpoDExVSOwYQ7kNvwGNElrg&_nc_oc=Adq3UALB1BtQxrwn09zA1LkV42OQ6r5k0Ms3YrVAvECU-VO7S7PFw3A5Pm6wMcCRqgc&_nc_zt=23&_nc_ht=scontent.fceb2-2.fna&_nc_gid=QxMnz1SpuY6BArrQvJLmoQ&_nc_ss=7b3a8&oh=00_AQUrMtWM4N0IY0k3efgAamjHafw5nXh08lWI0EDYJw43rA&oe=6B14530B', // Event image
    accentColor: '#0066FF', // Green theme color
  },
  
];
