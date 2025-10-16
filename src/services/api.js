const mockPlayers = [
  
  {
    id: 237,
    first_name: 'LeBron',
    last_name: 'James',
    position: 'F',
    team: { full_name: 'Los Angeles Lakers' },
    height_feet: 6,
    height_inches: 9,
    weight_pounds: 250
  },
  {
    id: 115,
    first_name: 'Stephen',
    last_name: 'Curry',
    position: 'G',
    team: { full_name: 'Golden State Warriors' },
    height_feet: 6,
    height_inches: 2,
    weight_pounds: 185
  },
  {
    id: 140,
    first_name: 'Kevin',
    last_name: 'Durant',
    position: 'F',
    team: { full_name: 'Houston Rockets' },
    height_feet: 6,
    height_inches: 10,
    weight_pounds: 240
  },
  {
    id: 228,
    first_name: 'Giannis',
    last_name: 'Antetokounmpo',
    position: 'F',
    team: { full_name: 'Milwaukee Bucks' },
    height_feet: 6,
    height_inches: 11,
    weight_pounds: 242
  },
  {
    id: 132,
    first_name: 'Luka',
    last_name: 'Doncic',
    position: 'G',
    team: { full_name: 'Los Angeles Lakers' },
    height_feet: 6,
    height_inches: 7,
    weight_pounds: 230
  },
  {
    id: 178,
    first_name: 'Nikola',
    last_name: 'Jokic',
    position: 'C',
    team: { full_name: 'Denver Nuggets' },
    height_feet: 6,
    height_inches: 11,
    weight_pounds: 284
  },
  {
    id: 145,
    first_name: 'Joel',
    last_name: 'Embiid',
    position: 'C',
    team: { full_name: 'Philadelphia 76ers' },
    height_feet: 7,
    height_inches: 0,
    weight_pounds: 280
  },
  {
    id: 189,
    first_name: 'Jayson',
    last_name: 'Tatum',
    position: 'F',
    team: { full_name: 'Boston Celtics' },
    height_feet: 6,
    height_inches: 8,
    weight_pounds: 210
  },
  {
    id: 201,
    first_name: 'Devin',
    last_name: 'Booker',
    position: 'G',
    team: { full_name: 'Phoenix Suns' },
    height_feet: 6,
    height_inches: 5,
    weight_pounds: 206
  },
  {
    id: 203,
    first_name: 'Anthony',
    last_name: 'Davis',
    position: 'C-F',
    team: { full_name: 'Dallas Mavericks' },
    height_feet: 6,
    height_inches: 10,
    weight_pounds: 253
  },
  {
    id: 192,
    first_name: 'Jimmy',
    last_name: 'Butler',
    position: 'F',
    team: { full_name: 'Golden State Warriors' },
    height_feet: 6,
    height_inches: 7,
    weight_pounds: 230
  },
  {
    id: 176,
    first_name: 'Damian',
    last_name: 'Lillard',
    position: 'G',
    team: { full_name: 'Portland Trail Blazers' },
    height_feet: 6,
    height_inches: 2,
    weight_pounds: 195
  },
  {
    id: 188,
    first_name: 'Jaylen',
    last_name: 'Brown',
    position: 'G-F',
    team: { full_name: 'Boston Celtics' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 223
  },
  {
    id: 174,
    first_name: 'Kawhi',
    last_name: 'Leonard',
    position: 'F',
    team: { full_name: 'Los Angeles Clippers' },
    height_feet: 6,
    height_inches: 7,
    weight_pounds: 225
  },
  {
    id: 175,
    first_name: 'Paul',
    last_name: 'George',
    position: 'F',
    team: { full_name: 'Philadelphia 76ers' },
    height_feet: 6,
    height_inches: 8,
    weight_pounds: 220
  },
  {
    id: 190,
    first_name: 'Donovan',
    last_name: 'Mitchell',
    position: 'G',
    team: { full_name: 'Cleveland Cavaliers' },
    height_feet: 6,
    height_inches: 3,
    weight_pounds: 215
  },
  {
    id: 191,
    first_name: 'Bam',
    last_name: 'Adebayo',
    position: 'C-F',
    team: { full_name: 'Miami Heat' },
    height_feet: 6,
    height_inches: 9,
    weight_pounds: 255
  },
  {
    id: 193,
    first_name: 'Karl-Anthony',
    last_name: 'Towns',
    position: 'C-F',
    team: { full_name: 'New York Knicks' },
    height_feet: 7,
    height_inches: 0,
    weight_pounds: 248
  },
  {
    id: 194,
    first_name: 'Trae',
    last_name: 'Young',
    position: 'G',
    team: { full_name: 'Atlanta Hawks' },
    height_feet: 6,
    height_inches: 1,
    weight_pounds: 164
  },
  {
    id: 195,
    first_name: 'Zion',
    last_name: 'Williamson',
    position: 'F',
    team: { full_name: 'New Orleans Pelicans' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 284
  },
  {
    id: 196,
    first_name: 'Ja',
    last_name: 'Morant',
    position: 'G',
    team: { full_name: 'Memphis Grizzlies' },
    height_feet: 6,
    height_inches: 2,
    weight_pounds: 174
  },
  {
    id: 197,
    first_name: 'Shai',
    last_name: 'Gilgeous-Alexander',
    position: 'G',
    team: { full_name: 'Oklahoma City Thunder' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 195
  },
  {
    id: 198,
    first_name: 'Anthony',
    last_name: 'Edwards',
    position: 'G',
    team: { full_name: 'Minnesota Timberwolves' },
    height_feet: 6,
    height_inches: 4,
    weight_pounds: 225
  },
  {
    id: 199,
    first_name: 'LaMelo',
    last_name: 'Ball',
    position: 'G',
    team: { full_name: 'Charlotte Hornets' },
    height_feet: 6,
    height_inches: 7,
    weight_pounds: 180
  },
  {
    id: 200,
    first_name: 'Tyrese',
    last_name: 'Haliburton',
    position: 'G',
    team: { full_name: 'Indiana Pacers' },
    height_feet: 6,
    height_inches: 5,
    weight_pounds: 185
  },
  {
    id: 202,
    first_name: 'Jalen',
    last_name: 'Brunson',
    position: 'G',
    team: { full_name: 'New York Knicks' },
    height_feet: 6,
    height_inches: 2,
    weight_pounds: 190
  },
  {
    id: 204,
    first_name: 'Pascal',
    last_name: 'Siakam',
    position: 'F',
    team: { full_name: 'Indiana Pacers' },
    height_feet: 6,
    height_inches: 8,
    weight_pounds: 230
  },
  {
    id: 205,
    first_name: 'DeAaron',
    last_name: 'Fox',
    position: 'G',
    team: { full_name: 'San Antonio Spurs' },
    height_feet: 6,
    height_inches: 3,
    weight_pounds: 185
  },
  {
    id: 206,
    first_name: 'Domantas',
    last_name: 'Sabonis',
    position: 'C-F',
    team: { full_name: 'Sacramento Kings' },
    height_feet: 6,
    height_inches: 11,
    weight_pounds: 240
  },
  {
    id: 207,
    first_name: 'Jaren',
    last_name: 'Jackson Jr.',
    position: 'F-C',
    team: { full_name: 'Memphis Grizzlies' },
    height_feet: 6,
    height_inches: 11,
    weight_pounds: 242
  },
  
  {
    id: 208,
    first_name: 'Brandon',
    last_name: 'Ingram',
    position: 'F',
    team: { full_name: 'Toronto Raptors' },
    height_feet: 6,
    height_inches: 8,
    weight_pounds: 190
  },
  {
    id: 209,
    first_name: 'Zach',
    last_name: 'LaVine',
    position: 'G',
    team: { full_name: 'Sacramento Kings' },
    height_feet: 6,
    height_inches: 5,
    weight_pounds: 200
  },
  {
    id: 210,
    first_name: 'DeMar',
    last_name: 'DeRozan',
    position: 'F-G',
    team: { full_name: 'Sacramento Kings' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 220
  },
  {
    id: 211,
    first_name: 'Kyrie',
    last_name: 'Irving',
    position: 'G',
    team: { full_name: 'Dallas Mavericks' },
    height_feet: 6,
    height_inches: 2,
    weight_pounds: 195
  },
  {
    id: 212,
    first_name: 'James',
    last_name: 'Harden',
    position: 'G',
    team: { full_name: 'Los Angeles Clippers' },
    height_feet: 6,
    height_inches: 5,
    weight_pounds: 220
  },
  {
    id: 213,
    first_name: 'Chris',
    last_name: 'Paul',
    position: 'G',
    team: { full_name: 'Los Angeles Clippers' },
    height_feet: 6,
    height_inches: 0,
    weight_pounds: 175
  },
  {
    id: 214,
    first_name: 'Russell',
    last_name: 'Westbrook',
    position: 'G',
    team: { full_name: 'Sacramento Kings' },
    height_feet: 6,
    height_inches: 3,
    weight_pounds: 200
  },
  {
    id: 215,
    first_name: 'Klay',
    last_name: 'Thompson',
    position: 'G',
    team: { full_name: 'Dallas Mavericks' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 220
  },
  {
    id: 216,
    first_name: 'Draymond',
    last_name: 'Green',
    position: 'F',
    team: { full_name: 'Golden State Warriors' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 230
  },
  {
    id: 217,
    first_name: 'Kristaps',
    last_name: 'Porzingis',
    position: 'C-F',
    team: { full_name: 'Atlanta Hawks' },
    height_feet: 7,
    height_inches: 3,
    weight_pounds: 240
  },
  {
    id: 218,
    first_name: 'Julius',
    last_name: 'Randle',
    position: 'F',
    team: { full_name: 'Minnesota Timberwolves' },
    height_feet: 6,
    height_inches: 8,
    weight_pounds: 250
  },
  {
    id: 219,
    first_name: 'Mikal',
    last_name: 'Bridges',
    position: 'F',
    team: { full_name: 'New York Knicks' },
    height_feet: 6,
    height_inches: 6,
    weight_pounds: 209
  },
  {
    id: 220,
    first_name: 'CJ',
    last_name: 'McCollum',
    position: 'G',
    team: { full_name: 'Washington Wizards' },
    height_feet: 6,
    height_inches: 3,
    weight_pounds: 190
  },
  {
    id: 221,
    first_name: 'Desmond',
    last_name: 'Bane',
    position: 'G',
    team: { full_name: 'Orlando Magic' },
    height_feet: 6,
    height_inches: 5,
    weight_pounds: 215
  },
  {
    id: 222,
    first_name: 'Evan',
    last_name: 'Mobley',
    position: 'C-F',
    team: { full_name: 'Cleveland Cavaliers' },
    height_feet: 6,
    height_inches: 11,
    weight_pounds: 215
  },
  {
    id: 223,
    first_name: 'Scottie',
    last_name: 'Barnes',
    position: 'F',
    team: { full_name: 'Toronto Raptors' },
    height_feet: 6,
    height_inches: 7,
    weight_pounds: 225
  },
  {
    id: 224,
    first_name: 'Paolo',
    last_name: 'Banchero',
    position: 'F',
    team: { full_name: 'Orlando Magic' },
    height_feet: 6,
    height_inches: 10,
    weight_pounds: 250
  },
  {
    id: 225,
    first_name: 'Chet',
    last_name: 'Holmgren',
    position: 'C-F',
    team: { full_name: 'Oklahoma City Thunder' },
    height_feet: 7,
    height_inches: 1,
    weight_pounds: 195
  },
  {
    id: 226,
    first_name: 'Victor',
    last_name: 'Wembanyama',
    position: 'C-F',
    team: { full_name: 'San Antonio Spurs' },
    height_feet: 7,
    height_inches: 4,
    weight_pounds: 210
  },
  {
    id: 227,
    first_name: 'Alperen',
    last_name: 'Sengun',
    position: 'C',
    team: { full_name: 'Houston Rockets' },
    height_feet: 6,
    height_inches: 11,
    weight_pounds: 243
  }
];

export async function searchPlayers(query){
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (!query || query.length < 2) {
    return [];
  }
  
  const searchTerm = query.toLowerCase();
  const results = mockPlayers.filter(player => 
    player.first_name.toLowerCase().includes(searchTerm) ||
    player.last_name.toLowerCase().includes(searchTerm) ||
    player.team.full_name.toLowerCase().includes(searchTerm) ||
    player.position.toLowerCase().includes(searchTerm)
  );
  
  return results;
}

export async function getPlayerSeasonStats(playerId, season = 2024){
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 400));
  
  // Stats básicos para todos los jugadores
  const baseStats = {
    'G': { pts: 24, reb: 4, ast: 8, stl: 1.2, blk: 0.3 },
    'F': { pts: 22, reb: 7, ast: 4, stl: 1.1, blk: 0.8 },
    'C': { pts: 20, reb: 11, ast: 3, stl: 0.8, blk: 1.5 },
    'default': { pts: 18, reb: 6, ast: 4, stl: 1.0, blk: 0.7 }
  };

  // Encontrar el jugador para saber su posición
  const player = mockPlayers.find(p => p.id === playerId);
  const position = player?.position?.[0] || 'default';
  const base = baseStats[position] || baseStats.default;
  
  // Generar 5 juegos con stats realistas
  const stats = Array(5).fill(0).map(() => ({
    pts: parseFloat((base.pts + (Math.random() * 8 - 4)).toFixed(1)),
    reb: parseFloat((base.reb + (Math.random() * 4 - 2)).toFixed(1)),
    ast: parseFloat((base.ast + (Math.random() * 4 - 2)).toFixed(1)),
    stl: parseFloat((base.stl + (Math.random() * 0.8 - 0.4)).toFixed(1)),
    blk: parseFloat((base.blk + (Math.random() * 0.8 - 0.4)).toFixed(1))
  }));
  
  return stats;
}