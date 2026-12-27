const t = (name: string, group: "A"|"B", color: string, ink: string, roster: string) =>
  ({ name, group, color, ink, players: roster.split("|").map(p => { const [no, ...n] = p.split(" "); return { no, name: n.join(" ") }; }) });

export const teams = [
 t("Elelu","A","#F4650C","#fff","37 Azzurri Jr|87 Smart|7 NTA|9 Phodeo|5 Onile|3 Owolabi Taiwo|12 Aduagba|12 Omoluabi|3 Bravia|24 Emehs|28 Dogo|24 Abu Ro'yan|04 Al Qhosimmy|22 KK|01 Comr Erudupe|10 Capable|02 King"),
 t("JCR","A","#161116","#fff","20 Nu'akofu|28 Smithullahi|07 D'titi Hub|16 Lawmaker|23 Arab|27 Abujawad Eleran|20 Olayinka|30 Olufadi|11 Cool-Cat|8 BMA|8 Olayiwola|11 Sundihano|25 Tallest|30 Big Rojo|19 B. Gafar|77 Comr Zyco|23 Ahmed Ahmed|14 Olarewaju|99 Okin Agaka"),
 t("OBG","A","#0B3FB5","#fff","66 Al Khalifa|16 Sagacity|25 Istijabah|19 Authentic|10 Egghead|4 Sturaro|9 Lucky Dubey|99 Almustaphaalaso Snr|10 Bashir Ashura|03 Amar|7 Habeeb|27 Y. Funsho|6 Tunji|24 Ragolis|17 Abuu Is'haq|5 AB Salah|17 Boluwatife|5 Brainadam"),
 t("Olohungbebe","A","#E6157A","#fff","66 Bakare|01 Logic|6 Omotosho|5 Kangs|41 Alachela|4 U. Sa'ad|18 Togun|14 Abnas|5 Da Radio General|9 Tbest|8 Romantic|24 Dimeji|01 Chaleepha|9 Yousaseef|11 AtunlusheofKwara|11 Mbappe|26 Alubarika|82 Smart|24 Kemobeck"),
 t("FIK Engineering","B","#FFD814","#0B1A6B","10 Shinex|19 Ikumeja|11 Certified Prince|96 Olarewaju|9 ADS|8 Wizkiu|12 Ganiki|12 Fele Poly|10 Hem-Dee|14 Adekaz|19 Unique|10 As-Shaakiryy|4 Whydee|4 Al Mustapha Alaso|25 Alanamu|88 Lastborn|07 Poet"),
 t("Jaji Autos","B","#D9141E","#fff","11 AlMustapha Alaso|30 Atteh|25 GOG Tech|99 Buba Mumeen|15 Sidoizzy|5 Umar Umar|3 AlMustapha Alaso|7 Mastermind|17 Olayiwola|14 Olaeetan|4 Alada|3 Itan’|7 Asala|63 Idera|16 Oloba|7 Legendlens|8 MVP|99 Megabyte|20 OgaAwonOmoLile"),
 t("Olesin","B","#7FD0F7","#0B1A6B","06 Ayaan|77 Hammad|17 Onikoko|05 Aromaradu|99 Aloba|88 Kola|45 R. Olobi|16 Atiku Fulani|24 Dimeji|10 Mahmud|01 Harzkid|5 Optics|14 Gustavo|11 Epo|23 Sho|25 Bamidele|10 Olojoku|01 QUICKPR.COM"),
 t("Otukoko","B","#0C6B37","#fff","69 Brightforge|7 Comr. Olowo|99 Al Mustapha Alaso|15 Abu Ni'mah|12 Abbasult|06 Confidence Glass|69 M. Omotosho|44 Horla|12 Alowonle Deco|20 Abdul|23 Ahmed|03 Kafo|24 Babaolobi|05 OgbeniMinsah|44 Abdulsalam|11 Man Boss|4 Abu Zahra"),
];
export type Team = (typeof teams)[number];
export const games = [["Football","⚽"],["Table tennis","🏓"],["Ludo","🎲"],["Draught","♟️"],["Scrabble","🔤"]];
export const scrabble = [["11:30am - 12:00pm","Adjudicator’s address"],["12:00pm - 12:40pm","Round 1"],["12:45pm - 1:25pm","Round 2"],["1:30pm - 2:10pm","Round 3"],["2:15pm - 2:55pm","Round 4"],["3:15pm - 3:45pm","Lunch break"],["3:45pm - 4:25pm","Round 5"]];
export const champions = games.map(([n]) => `${n} winner`);
export const awards = ["MVP Football","MVP Table Tennis","MVP Ludo","MVP Draught","MVP Scrabble","Highest Goal Scorer","Fan of the Event","Best Coach","Most Outstanding Committee Member","Creative Media Talent of the Year","Golden Gloves","Hall of Fame","PWKY Ambassador"];
