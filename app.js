'use strict';

const grigolPortrait = 'https://georgianencyclopedia.ge/img/grigol_xanzteli%2C_s3269%2C_krebuli%2C302v.jpg';

// ბმულები მიჰყვება მომხმარებლის მიერ გამოგზავნილ სასწავლო წიგნს.
// წიგნის დაბეჭდილი გვერდი FlipHTML5-ის #p მაჩვენებელზე +2-ით იხსნება:
// მაგალითად, წიგნის გვ. 113 = #p=115, წიგნის გვ. 114 = #p=116.
const bookUrl = printedPage => `https://online.fliphtml5.com/njlgv/lglt/#p=${printedPage + 2}`;
const bookLink = (printedPage, title) => ({
  label: `გვ. ${printedPage} — ${title}`,
  url: bookUrl(printedPage)
});

// შვიდი მთავარი პლანეტა. პლანეტების მზიდან დაშორების რეალური რიგი უცვლელია.
// პირველ გამოჩენად მითითებულია მომხმარებლის სასწავლო წიგნის შესაბამისი მონაკვეთი.
const planets = [
  {
    id:'saba', number:1, orbit:1, realPlanet:'მერკური', angle:300, name:'საბა იშხნელი', short:'საბა', color:'#9da2a8', texture:'mercury',
    type:'პლანეტა 01 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — გვ. 101; ბაგრატთან შეხვედრა — გვ. 121',
    place:'გვ. 101 — სასულიერო ცხოვრების ახალი გზა – ქართლიდან გაპარვა',
    chapter:'გვ. 101 — ქართლიდან გაპარვა',
    chapterLinks:[bookLink(101,'სასულიერო ცხოვრების ახალი გზა – ქართლიდან გაპარვა'),bookLink(121,'საბა იშხნელის სტუმრობა ბაგრატ კურაპალატთან')],
    connection:'გრიგოლის დედისდისწული და მისი პირველი თანამოღვაწე',
    subtitle:'იშხნის მეორედ აღმაშენებელი და ეპისკოპოსი',
    description:'საბა იშხნელი, რომელსაც თხზულებაში საბანიც ეწოდება, გრიგოლ ხანძთელის ახლო ნათესავი და თანამოღვაწეა. იგი გრიგოლთან, თეოდორესა და ქრისტეფორესთან ერთად ტოვებს ქართლს და კლარჯეთში მიდის. მოგვიანებით საბა იშხნის მიტოვებულ საყდარს აღადგენს და მის ეპისკოპოსად მსახურობს.',
    story:'წიგნის გვ. 101-ზე საბა პირველად ჩნდება გრიგოლის თანამგზავრად, ქართლიდან წასვლის ეპიზოდში. მოგვიანებით იშხნის აღდგენა მის მთავარ ღვაწლად არის წარმოდგენილი. გვ. 121-ზე მოთხრობილია მისი სტუმრობა ბაგრატ კურაპალატთან: ბაგრატი საბას იწვევს, ხოლო საბა მეფესთან ურთიერთობისას სულიერ დამოუკიდებლობასა და თავმდაბლობას ინარჩუნებს.',
    relations:'გრიგოლთან აკავშირებს ნათესაობა, საერთო რწმენა და მონაზვნური მოღვაწეობა. ამბა გიორგი ოპიზაში სწორედ გრიგოლსა და მის პირველ თანამოღვაწეებს იღებს.'
  },
  {
    id:'theodore', number:2, orbit:2, realPlanet:'ვენერა', angle:350, name:'თეოდორე', short:'თეოდორე', color:'#d9b477', texture:'venus',
    type:'პლანეტა 02 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — გვ. 101; აფხაზეთის მოგზაურობა — გვ. 118',
    place:'გვ. 101 — ქართლიდან გაპარვა; გვ. 118 — აფხაზეთისკენ გამგზავრება', chapter:'გვ. 101 — ქართლიდან გაპარვა',
    chapterLinks:[bookLink(101,'სასულიერო ცხოვრების ახალი გზა – ქართლიდან გაპარვა'),bookLink(118,'თეოდორესა და ქრისტეფორეს გაპარვა და გრიგოლის შეხვედრა მეფე დემეტრესთან')],
    connection:'გრიგოლის პირველი თანამოღვაწე და მონასტერთა აღმაშენებელი',
    subtitle:'ნეძვის მონასტრის აღმაშენებელი',
    description:'თეოდორე გრიგოლის ერთ-ერთი პირველი თანამოღვაწეა. იგი საბასა და ქრისტეფორესთან ერთად ტოვებს ქართლს და გრიგოლთან ერთად ოპიზაში მიდის. შემდგომ იგი სამონასტრო ცხოვრების გავრცელებასა და ნეძვის მონასტრის აღმშენებლობაში მონაწილეობს.',
    story:'გვ. 118-ზე მოთხრობილია, როგორ მიემართებიან თეოდორე და ქრისტეფორე ფარულად აფხაზეთში, რადგან მონასტრის აშენება სურთ. გზად ისინი მირიან აზნაურის მცირეწლოვან ვაჟს, არსენს, მოწაფედ იბარებენ. გრიგოლი მათ საძებნელად მიდის, მეფე დემეტრეს ხვდება და მოგვიანებით მათი სამონასტრო საქმიანობის გაგრძელებას უწყობს ხელს.',
    relations:'თეოდორე ქრისტეფორეს თანამოღვაწეა. არსენისა და აფხაზეთში გამართული სამონასტრო საქმის გამო იგი პირდაპირ არის დაკავშირებული არსენთან და დემეტრე მეფესთან.'
  },
  {
    id:'christopher', number:3, orbit:3, realPlanet:'დედამიწა', angle:42, name:'ქრისტეფორე', short:'ქრისტეფორე', color:'#5da9d8', texture:'earth',
    type:'პლანეტა 03 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — გვ. 101; აფხაზეთის მოგზაურობა — გვ. 118',
    place:'გვ. 101 — ქართლიდან გაპარვა; გვ. 118 — აფხაზეთისკენ გამგზავრება', chapter:'გვ. 101 — ქართლიდან გაპარვა',
    chapterLinks:[bookLink(101,'სასულიერო ცხოვრების ახალი გზა – ქართლიდან გაპარვა'),bookLink(118,'თეოდორესა და ქრისტეფორეს გაპარვა და გრიგოლის შეხვედრა მეფე დემეტრესთან')],
    connection:'გრიგოლის პირველი თანამოღვაწე და თეოდორეს თანამგზავრი',
    subtitle:'კვირიკეწმინდის სავანის აღმაშენებელი',
    description:'ქრისტეფორე გრიგოლის პირველ თანამოღვაწეთა შორისაა. იგი საბასა და თეოდორესთან ერთად ტოვებს ქართლს და ოპიზაში მიდის. მოგვიანებით თეოდორესთან ერთად აფხაზეთში მიემგზავრება მონასტრის დასაარსებლად და სამონასტრო აღმშენებლობას აგრძელებს.',
    story:'გვ. 118-ზე ქრისტეფორე თეოდორესთან ერთად ფარულად მიემგზავრება აფხაზეთში. გზად ისინი არსენს იბარებენ მოწაფედ, ხოლო აფხაზთა მეფე დემეტრე მათ პატივით იღებს. გვ. 121-ზე ნახსენებია იერუსალიმიდან მოსული ილარიონიც, რომელიც თეოდორესა და ქრისტეფორესთან ერთად იყო წამოსული ხანძთიდან და მოგვიანებით უბის მონასტრის წინამძღვრად დაინიშნა.',
    relations:'ქრისტეფორეს მთავარი სიუჟეტური კავშირებია თეოდორესთან, არსენთან, დემეტრე მეფესთან და ილარიონთან. ეს კავშირები ტექსტში აფხაზეთში მოგზაურობასა და უბის მონასტრის დაარსებას უკავშირდება.'
  },
  {
    id:'huedios', number:4, orbit:4, realPlanet:'მარსი', angle:96, name:'ხუედიოსი', short:'ხუედიოსი', color:'#d4774e', texture:'mars',
    type:'პლანეტა 04 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — გვ. 102; ხანძთის მშენებლობა — გვ. 102–104',
    place:'გვ. 102 — ხუედიოსთან შეხვედრა და მონასტრის მშენებლობის დაწყება', chapter:'გვ. 102 — ხუედიოსთან შეხვედრა',
    chapterLinks:[bookLink(102,'ხუედიოსთან შეხვედრა და მონასტრის მშენებლობის დაწყება'),bookLink(104,'ხუედიოსის გამოქვაბული და ხანძთის მშენებლობის დაწყება')],
    connection:'ხანძთაში გრიგოლის მოსვლამდე განმარტოებული ბერი',
    subtitle:'მოხუცი მეუდაბნოე, რომელმაც გრიგოლის მისია წინასწარ იხილა',
    description:'ხუედიოსი ხანძთაში განმარტოებით მცხოვრები მოხუცი ბერია. იგი სულიერი გამოცდილებითა და ღრმა რწმენით გამოირჩევა. გრიგოლის მისვლისას ხუედიოსი მას სთხოვს კურთხევას და წინასწარმეტყველურად ესაუბრება მის მომავალ სამწყსო მსახურებაზე.',
    story:'წიგნის გვ. 102-ზე სათაურითვეა გამოყოფილი გრიგოლის ხუედიოსთან შეხვედრა და მონასტრის მშენებლობის დაწყება. ხუედიოსი გრიგოლს ახლომდებარე გამოქვაბულს აჩვენებს, სადაც დარჩენას აპირებს, ხოლო გრიგოლი ძმებთან ერთად ხანძთის მონასტრის მშენებლობას იწყებს.',
    relations:'ხუედიოსი გრიგოლს ხანძთის ადგილზე ხვდება და მონასტრის დაარსების დასაწყისს უკავშირდება. ამ სასწავლო წიგნის შერჩეულ მონაკვეთებში მასთან დაკავშირებული ცალკე თანამგზავრი არ ჩანს, ამიტომ მარსთან ხელოვნური მთვარე არ არის დამატებული.'
  },
  {
    id:'ashot', number:5, orbit:5, realPlanet:'იუპიტერი', angle:150, name:'აშოტ კურაპალატი', short:'აშოტი', color:'#c89a70', texture:'jupiter',
    type:'პლანეტა 05 · მთავარი პერსონაჟი', era:'გრიგოლთან შეხვედრის მონაკვეთი — გვ. 109; ვაჟები — გვ. 112; აშოტის სიყვარულის ამბავი — გვ. 134',
    place:'გვ. 109 — გაბრიელ დაფანჩულსა და აშოტ კურაპალატთან შეხვედრა', chapter:'გვ. 109 — აშოტისა და გრიგოლის შეხვედრა',
    chapterLinks:[bookLink(109,'გრიგოლ ხანძთელის შეხვედრა გაბრიელ დაფანჩულსა და აშოტ კურაპალატთან'),bookLink(112,'აშოტის ვაჟები — ადარნერსე, ბაგრატი და გუარამი'),bookLink(134,'აშოტის სიყვარულის ამბავი')],
    connection:'ტაო-კლარჯეთის მმართველი და მონასტრების მფარველი',
    subtitle:'ხელისუფალი, რომლის ურთიერთობა გრიგოლთან სულიერ პასუხისმგებლობასაც აჩვენებს',
    description:'აშოტ კურაპალატი ტაო-კლარჯეთის მმართველია. წიგნის გვ. 109-ზე გრიგოლისა და აშოტის შეხვედრა გაბრიელ დაფანჩულის შუამდგომლობით იწყება. აშოტი პატივით იღებს გრიგოლს და მის სამონასტრო საქმიანობას მატერიალურად უჭერს მხარს.',
    story:'გრიგოლი აშოტს ხანძთის საჭიროებებსა და სამონასტრო აღმშენებლობაზე ესაუბრება. აშოტი მონასტერს მიწებს სწირავს, მათ შორის შატბერდის ადგილს; მის ვაჟებსაც შეაქვთ წვლილი. გვ. 134-ზე მოთხრობილია აშოტის სიყვარულის ამბავი, რომელშიც გრიგოლი მის ზნეობრივ შეცდომას ამხელს, ხოლო ფებრონია ქალს იცავს.',
    relations:'აშოტი დაკავშირებულია გაბრიელ დაფანჩულთან, მის მეუღლე მარიამთან და საკუთარ ვაჟებთან — ადარნერსესთან, ბაგრატთან და გუარამთან. ცქირის ეპიზოდშიც აშოტი ფიგურირებს, რადგან ცქირი მისგან ანჩის საყდარს ითხოვს.'
  },
  {
    id:'gabriel', number:6, orbit:6, realPlanet:'სატურნი', angle:205, name:'გაბრიელ დაფანჩული', short:'გაბრიელი', color:'#d8bf8b', texture:'saturn',
    type:'პლანეტა 06 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — გვ. 109; ხანძთის ეკლესიის დახმარება — გვ. 110',
    place:'გვ. 109 — გრიგოლის შეხვედრა გაბრიელ დაფანჩულთან', chapter:'გვ. 109 — გაბრიელ დაფანჩული',
    chapterLinks:[bookLink(109,'გრიგოლ ხანძთელის შეხვედრა გაბრიელ დაფანჩულსა და აშოტ კურაპალატთან'),bookLink(110,'გაბრიელის დახმარება და ფებრონიას გამოჩენა'),bookLink(114,'ტექსტის გასააზრებელი კითხვები — გაბრიელისა და გრიგოლის შეთანხმება')],
    connection:'აშოტის კარის დიდებული აზნაური და გრიგოლის ქველმოქმედი შემწე',
    subtitle:'დიდებული აზნაური, რომელმაც ხანძთის აღმშენებლობას მატერიალურად შეუწყო ხელი',
    description:'გაბრიელ დაფანჩული აშოტ კურაპალატის კარზე გავლენიანი აზნაურია. წიგნი მას სიმდიდრით, სიბრძნით, გამბედაობითა და კეთილმორწმუნეობით ახასიათებს. იგი გრიგოლს და ხანძთის საძმოს მატერიალურად ეხმარება.',
    story:'როდესაც გრიგოლი გაბრიელის სახლს სტუმრობს, მას შინ არ ხვდება; გრიგოლს მისი მეუღლე მარიამი პატივით იღებს. გაბრიელი მოგვიანებით გრიგოლს თავად ხვდება, სულიერ და მატერიალურ ურთიერთდახმარებაზე ესაუბრება, ხოლო ხანძთის ქვითკირის ეკლესიის ასაშენებლად კირითხუროებსა და მასალას აგზავნის.',
    relations:'გაბრიელი მარიამის მეუღლეა და აშოტის კარის დიდებული. მისი ოჯახური და პოლიტიკური კავშირები უშუალოდ უკავშირდება გრიგოლის სამონასტრო აღმშენებლობას.'
  },
  {
    id:'febronia', number:7, orbit:7, realPlanet:'ურანი', angle:260, name:'დედა ფებრონია', short:'ფებრონია', color:'#a8dce2', texture:'uranus',
    type:'პლანეტა 07 · მთავარი პერსონაჟი', era:'პირველი მოხსენიება — გვ. 110; ზენონის თავგადასავალი — გვ. 113; აშოტის ამბავი — გვ. 134',
    place:'გვ. 110 — მერეში დამკვიდრება; გვ. 113 — ზენონის თავგადასავალი', chapter:'გვ. 110 — ფებრონიას პირველი მოხსენიება',
    chapterLinks:[bookLink(110,'დედა ფებრონიას მერეში დამკვიდრება'),bookLink(113,'ზენონის თავგადასავალი'),bookLink(134,'აშოტის სიყვარულის ამბავი — ფებრონიას მხილება')],
    connection:'მერეში დამკვიდრებული მონაზონი და გრიგოლის სულიერი მეგობარი',
    subtitle:'მერეს დედათა სავანის სულიერი წინამძღოლი და ზნეობრივი ავტორიტეტი',
    description:'დედა ფებრონია სამცხიდან მოდის და მერეში მკვიდრდება. წიგნის გვ. 110-ზე იგი გრიგოლთან ერთად მოხსენიებულია როგორც მისი სულიერი მეგობარი და თანამოაზრე. მოგვიანებით მის სიმტკიცესა და ზნეობრივ გამბედაობას რამდენიმე მნიშვნელოვანი ეპიზოდი წარმოაჩენს.',
    story:'გვ. 113-ზე, „ზენონის თავგადასავალში“, ფებრონია ზენონს იღებს, ხოლო გრიგოლთან მისვლაში ეხმარება. გვ. 134-ზე, აშოტის სიყვარულის ამბავში, იგი ქალს მფარველობს და აშოტს ზნეობრივად ამხელს. ეს ეპიზოდი ფებრონიას დამოუკიდებელ სულიერ ავტორიტეტს წარმოაჩენს.',
    relations:'ფებრონია გრიგოლის სულიერი მეგობარია. ზენონი მისი შუამავლობით ხვდება გრიგოლს და ხანძთაში მიდის; ამიტომ ზენონი ურანის თანამგზავრადაა განლაგებული.'
  }
];

// თანამგზავრები მხოლოდ მაშინ არის მიბმული პლანეტაზე, როცა წიგნში პირდაპირი
// ნათესაური, სულიერი, სამონასტრო ან სიუჟეტური კავშირი დასტურდება.
const satellites = [
  {
    id:'abba-giorgi', kind:'satellite', parentId:'saba', parentPlanet:'მერკური', short:'ამბა გიორგი', name:'ამბა გიორგი', chapter:'გვ. 103 — ოპიზის წინამძღვარი',
    chapterLinks:[bookLink(103,'გრიგოლისა და ძმების დაბრუნება ამბა გიორგისთან')],
    type:'თანამგზავრი · ოპიზის მონასტერი', era:'მოხსენიებულია ქართლიდან წასვლის ეპიზოდის გაგრძელებაში — გვ. 103', place:'გვ. 103 — ოპიზის მონასტერი',
    connection:'ოპიზის წინამძღვარი, რომელიც გრიგოლსა და მის თანამოღვაწეებს იღებს',
    subtitle:'ოპიზის მონასტრის მამასახლისი',
    description:'ამბა გიორგი ოპიზის მონასტრის წინამძღვარია. ტექსტში გრიგოლი ხუედიოსის მონახულების შემდეგ ოპიზაში ბრუნდება, ძმებს ხუედიოსისა და ხანძთის ადგილის შესახებ უამბობს და ამბა გიორგისთან მიჰყავს. ამბა გიორგი მათ ლოცვას აძლევს და სიხარულით ისტუმრებს ხანძთისკენ.',
    story:'ეს ეპიზოდი აჩვენებს ოპიზის მონასტრის როლს გრიგოლისა და მისი თანამოღვაწეების სულიერ გზაზე: მათ იქ მიიღეს მხარდაჭერა და საჭირო სამონასტრო დახმარება.',
    relations:'მერკურისთანაა მიბმული, რადგან ეს თანამგზავრი საბასაც და გრიგოლის პირველ ჯგუფსაც უკავშირდება; ამბა გიორგი ოპიზაში მათ ერთობლივ მოღვაწეობას იღებს.'
  },
  {
    id:'arseni', kind:'satellite', parentId:'theodore', parentPlanet:'ვენერა', short:'არსენი', name:'არსენი', chapter:'გვ. 118 — თეოდორესა და ქრისტეფორეს მოგზაურობა',
    chapterLinks:[bookLink(118,'თეოდორესა და ქრისტეფორეს გაპარვა და გრიგოლის შეხვედრა მეფე დემეტრესთან'),bookLink(128,'ჯავახეთის კრება და ეფრემის ღვაწლი — არსენის საკითხი')],
    type:'თანამგზავრი · მოწაფე და საეკლესიო მოღვაწე', era:'პირველი გამოჩენა — გვ. 118; საეკლესიო საკითხი — გვ. 128', place:'გვ. 118 — მირიან აზნაურის ოჯახი',
    connection:'მირიან აზნაურის ძე; თეოდორესა და ქრისტეფორეს მიერ მოწაფედ მიღებული ყრმა',
    subtitle:'გრიგოლის აღზრდილი მოწაფე და ქართლის კათალიკოსი',
    description:'არსენი სამცხის დიდებული აზნაურის, მირიანის, დაახლოებით ექვსი წლის ვაჟია. თეოდორე და ქრისტეფორე მას მონაზვნურ სამოსელში შემოსავენ და მამის თანხმობით თავიანთ სულიერ მოძღვარს, გრიგოლს, მოწაფედ აღუთქვამენ. მოგვიანებით არსენი ქართლის კათალიკოსი ხდება.',
    story:'წიგნის გვ. 118-ზე თეოდორე და ქრისტეფორე აფხაზეთისკენ მიმავალ გზაზე მირიანის ოჯახს სტუმრობენ და არსენს იბარებენ. გვ. 128-ზე კი მოთხრობილია არსენის კათალიკოსად დადგენის საკითხი და ჯავახეთის კრება, რომელზეც გრიგოლი მის ღირსებას იცავს.',
    relations:'ვენერასთანაა დაკავშირებული, რადგან არსენს თეოდორე და ქრისტეფორე იღებენ მოწაფედ. მისი აღზრდა კი გრიგოლის სულიერ ხელმძღვანელობას უკავშირდება.'
  },
  {
    id:'demetre', kind:'satellite', parentId:'theodore', parentPlanet:'ვენერა', short:'დემეტრე', name:'დემეტრე — აფხაზთა მეფე', chapter:'გვ. 118 — მეფე დემეტრესთან შეხვედრა',
    chapterLinks:[bookLink(118,'თეოდორესა და ქრისტეფორეს გაპარვა და გრიგოლის შეხვედრა მეფე დემეტრესთან'),bookLink(121,'უბის მონასტრის დაარსება და ილარიონის დანიშვნა')],
    type:'თანამგზავრი · საერო ხელისუფალი', era:'პირველი გამოჩენა — გვ. 118; უბის მონასტრის დაარსება — გვ. 121', place:'გვ. 118 — აფხაზეთი',
    connection:'აფხაზთა მეფე; თეოდორესა და ქრისტეფორეს, შემდეგ კი გრიგოლის მასპინძელი',
    subtitle:'მმართველი, რომელმაც უბის მონასტრის დაარსებას შეუწყო ხელი',
    description:'დემეტრე აფხაზთა მეფეა. იგი აფხაზეთში ჩასულ თეოდორესა და ქრისტეფორეს პატივით იღებს და კარგ ადგილას ამკვიდრებს. მოგვიანებით გრიგოლსაც მასპინძლობს და უბის მონასტრის დაარსებას სთხოვს.',
    story:'გვ. 118-ზე დემეტრე თეოდორესა და ქრისტეფორეს კეთილად იღებს. შემდეგ გრიგოლი მათ საძებნელად ჩადის. მეფის თხოვნით გრიგოლი უბის მონასტერს აარსებს და იერუსალიმიდან მოსულ ილარიონს წინამძღვრად ადგენს; გვ. 121-ზე წიგნი დემეტრეს მიერ მონასტრის მშენებლობისთვის გაღებულ შესაწირსაც აღწერს.',
    relations:'ვენერასთანაა მიბმული, რადგან მისი პირველი მნიშვნელოვანი ეპიზოდი თეოდორესა და ქრისტეფორეს აფხაზეთში ჩასვლას უკავშირდება.'
  },
  {
    id:'ilarion', kind:'satellite', parentId:'christopher', parentPlanet:'დედამიწა', short:'ილარიონი', name:'ილარიონ იერუსალიმელი', chapter:'გვ. 121 — უბის მონასტრის წინამძღვარი',
    chapterLinks:[bookLink(121,'საბა იშხნელის სტუმრობა ბაგრატ კურაპალატთან — ილარიონის შესახებ მონაკვეთი')],
    type:'თანამგზავრი · მონასტრის წინამძღვარი', era:'პირველი მოხსენიება — გვ. 121', place:'გვ. 121 — უბის მონასტერი',
    connection:'იერუსალიმიდან მოსული მოხუცი ბერი; უბის მონასტრის მამასახლისი',
    subtitle:'უბის მონასტრის წინამძღოლი და წიგნთა მცველი',
    description:'ილარიონ იერუსალიმიდან მოსული სარწმუნო მოხუცი ბერია. წიგნი აღნიშნავს, რომ იგი ხანძთიდან თეოდორესა და ქრისტეფორესთან ერთად იყო წამოსული და კარგი წიგნები ჰქონდა.',
    story:'როდესაც გრიგოლი უბის მონასტერს აარსებს, ილარიონს მის მამასახლისად ნიშნავს. გრიგოლი თავის წიგნებსაც ახალ მონასტერს უტოვებს, ხოლო დემეტრე მეფე მშენებლობისთვის შესაწირს გასცემს.',
    relations:'დედამიწასთანაა დაკავშირებული, რადგან ილარიონი ხანძთიდან თეოდორესა და ქრისტეფორესთან ერთად იყო წამოსული; მისი დანიშვნა კი გრიგოლის მიერ დაარსებულ უბის მონასტერს უკავშირდება.'
  },
  {
    id:'mariam', kind:'satellite', parentId:'gabriel', parentPlanet:'სატურნი', short:'მარიამი', name:'მარიამი', chapter:'გვ. 109 — გაბრიელის ოჯახი',
    chapterLinks:[bookLink(109,'გრიგოლის შეხვედრა გაბრიელ დაფანჩულთან და მარიამთან')],
    type:'თანამგზავრი · ოჯახის წევრი და მასპინძელი', era:'პირველი გამოჩენა — გვ. 109', place:'გვ. 109 — გაბრიელ დაფანჩულის სახლი',
    connection:'გაბრიელ დაფანჩულის მეუღლე; გრიგოლს მასპინძლობს გაბრიელის არყოფნისას',
    subtitle:'ქველმოქმედი ქალი, რომელმაც გრიგოლს დახმარება აღუთქვა',
    description:'მარიამი გაბრიელ დაფანჩულის მეუღლეა. როდესაც გრიგოლი გაბრიელის სახლს სტუმრობს, გაბრიელი შინ არ არის და მარიამი მას პატივით იღებს.',
    story:'მარიამი გრიგოლს კეთილად უმასპინძლდება და დახმარებას აღუთქვამს. შემდეგ გაბრიელი ბრუნდება, თავადაც ხვდება გრიგოლს და მათ შორის სულიერი და მატერიალური ურთიერთდახმარების შეთანხმება ყალიბდება.',
    relations:'სატურნთანაა დაკავშირებული, რადგან მარიამი გაბრიელ დაფანჩულის მეუღლეა და სწორედ მათი ოჯახი ეხმარება ხანძთის მონასტერს.'
  },
  {
    id:'zenon', kind:'satellite', parentId:'febronia', parentPlanet:'ურანი', short:'ზენონი', name:'ზენონი', chapter:'გვ. 113 — ზენონის თავგადასავალი',
    chapterLinks:[bookLink(113,'ზენონის თავგადასავალი'),bookLink(114,'კრიტიკული აზროვნებისა და ტექსტის გასააზრებელი კითხვები')],
    type:'თანამგზავრი · მონაზვნობის მსურველი', era:'პირველი გამოჩენა — გვ. 113; კითხვები ეპიზოდზე — გვ. 114', place:'გვ. 113 — ზენონის თავგადასავალი',
    connection:'ახალგაზრდა, რომელსაც დედა ფებრონია გრიგოლთან მისვლაში ეხმარება',
    subtitle:'ახალგაზრდა, რომელმაც შურისძიების ნაცვლად მონაზვნობა აირჩია',
    description:'ზენონი სამცხის წარჩინებული და ღვთისმსახურებით აღზრდილი ოჯახის შვილია. მშობლების გარდაცვალების შემდეგ მას და მის დას მემკვიდრეობა დარჩათ. მას მონაზვნობა სურს, თუმცა დის სახლიდან წასვლა მძიმე განსაცდელის წინაშე აყენებს.',
    story:'გვ. 113-ზე ზენონი დას დასდევს, მაგრამ გზაში აცნობიერებს, რომ მისი მოკვლა ცოდვა იქნებოდა და საკუთარ სულს დააზიანებდა. ამიტომ შურისძიებაზე უარს ამბობს, ქონებას ტოვებს და მონაზვნურ ცხოვრებას ირჩევს. იგი მერეში დედა ფებრონიასთან მიდის; ფებრონია მას გრიგოლთან აკავშირებს, ხოლო გრიგოლი ხანძთაში იღებს.',
    relations:'ურანთანაა მიბმული, რადგან დედა ფებრონია ზენონს იღებს და გრიგოლთან მისვლაში ეხმარება. ეს კავშირი პირდაპირ არის მოთხრობილი „ზენონის თავგადასავალში“.'
  },
  {
    id:'adarnerses', kind:'satellite', parentId:'ashot', parentPlanet:'იუპიტერი', short:'ადარნერსე', name:'ადარნერსე', chapter:'გვ. 112 — აშოტის ვაჟები',
    chapterLinks:[bookLink(112,'აშოტის ვაჟები — ადარნერსე, ბაგრატი და გუარამი'),bookLink(138,'ადარნერსეს სიყვარულის ამბავი')],
    type:'თანამგზავრი · აშოტის ოჯახი', era:'პირველი მოხსენიება — გვ. 112; საკუთარი ეპიზოდი — გვ. 138', place:'გვ. 112 — აშოტის ვაჟები; გვ. 138 — ადარნერსეს სიყვარულის ამბავი',
    connection:'აშოტ კურაპალატის უფროსი ვაჟი',
    subtitle:'აშოტის უფროსი ვაჟი, რომლის შესახებ ცალკე ეპიზოდიც არის მოთხრობილი',
    description:'ადარნერსე აშოტ კურაპალატის უფროსი ვაჟია. სასწავლო წიგნის განმარტება მას აშოტის მემკვიდრეთა შორის უფროსად ასახელებს.',
    story:'გვ. 112-ზე ადარნერსე ბაგრატსა და გუარამთან ერთად არის დასახელებული, როგორც აშოტის ერთ-ერთი ვაჟი. გვ. 138-ზე მას საკუთარი მონაკვეთი — „ადარნერსეს სიყვარულის ამბავი“ — ეძღვნება.',
    relations:'იუპიტერთანაა დაკავშირებული, რადგან იგი აშოტ კურაპალატის შვილია.'
  },
  {
    id:'bagrat', kind:'satellite', parentId:'ashot', parentPlanet:'იუპიტერი', short:'ბაგრატი', name:'ბაგრატ კურაპალატი', chapter:'გვ. 112 — აშოტის ვაჟები',
    chapterLinks:[bookLink(112,'აშოტის ვაჟები — ადარნერსე, ბაგრატი და გუარამი'),bookLink(121,'საბა იშხნელის სტუმრობა ბაგრატ კურაპალატთან')],
    type:'თანამგზავრი · აშოტის ოჯახი და მმართველი', era:'პირველი მოხსენიება — გვ. 112; საბასთან შეხვედრა — გვ. 121', place:'გვ. 112 — აშოტის ვაჟები; გვ. 121 — საბა იშხნელის სტუმრობა',
    connection:'აშოტ კურაპალატის ვაჟი და მემკვიდრე',
    subtitle:'მმართველი, რომელმაც სამონასტრო აღმშენებლობა გააგრძელა',
    description:'ბაგრატ კურაპალატი აშოტის ერთ-ერთი ვაჟია. წიგნის განმარტების მიხედვით, იგი 826–876 წლებში ტაო-კლარჯეთს განაგებდა და მამის მიერ დაწყებული სამონასტრო მშენებლობა გააგრძელა.',
    story:'გვ. 112-ზე ბაგრატი ადარნერსესა და გუარამთან ერთად მოხსენიებულია, როგორც აშოტის ვაჟი. გვ. 121-ზე საბა იშხნელი მის მიწვევას იღებს; ამ მონაკვეთში ბაგრატისა და საბას შეხვედრა და იშხნის საყდრის აღდგენის ამბავია მოთხრობილი.',
    relations:'იუპიტერთანაა დაკავშირებული, რადგან ბაგრატი აშოტის შვილია და აგრძელებს მამის მმართველობითა და მონასტრების მხარდაჭერით დაწყებულ საქმეს.'
  },
  {
    id:'guaram-mamphali', kind:'satellite', parentId:'ashot', parentPlanet:'იუპიტერი', short:'გუარამი', name:'გუარამ მამფალი', chapter:'გვ. 112 — აშოტის ვაჟები',
    chapterLinks:[bookLink(112,'აშოტის ვაჟები — ადარნერსე, ბაგრატი და გუარამი'),bookLink(128,'ჯავახეთის კრება და ეფრემის ღვაწლი')],
    type:'თანამგზავრი · აშოტის ოჯახი და მმართველი', era:'პირველი მოხსენიება — გვ. 112; ჯავახეთის კრება — გვ. 128', place:'გვ. 112 — აშოტის ვაჟები; გვ. 128 — ჯავახეთის კრება',
    connection:'აშოტ კურაპალატის უმცროსი ვაჟი',
    subtitle:'მამფალი, რომელმაც არსენის საკითხზე საეკლესიო კრება მოიწვია',
    description:'გუარამ მამფალი აშოტ კურაპალატის უმცროსი ვაჟია. წიგნის განმარტება აღნიშნავს, რომ სიცოცხლის ბოლოს იგი ბერად აღიკვეცა.',
    story:'გვ. 112-ზე გუარამი აშოტის ვაჟად არის დასახელებული. გვ. 128-ის „ჯავახეთის კრება და ეფრემის ღვაწლში“ იგი ეპისკოპოსებისა და უდაბნოს მამების შეკრებას იწვევს არსენის კათალიკოსად დადგენის საკითხზე.',
    relations:'იუპიტერთანაა დაკავშირებული, რადგან გუარამი აშოტის შვილია და ნაწარმოებში მის ოჯახურ და პოლიტიკურ წრეს ეკუთვნის.'
  },
  {
    id:'tsqiri', kind:'satellite', parentId:'ashot', parentPlanet:'იუპიტერი', short:'ცქირი', name:'ცქირი', chapter:'გვ. 142 — ცქირი',
    chapterLinks:[bookLink(142,'ცქირი')],
    type:'თანამგზავრი · სიუჟეტის მოწინააღმდეგე', era:'პირველი გამოჩენა — გვ. 142', place:'გვ. 142 — ცქირი',
    connection:'აშოტისგან ანჩის საყდრის მიღების მცდელობით დაკავშირებული მოწინააღმდეგე',
    subtitle:'დიაკონი, რომლის ქმედებებს გრიგოლი და კლარჯეთის მამები ამხელენ',
    description:'ცქირი თხზულების გვიანდელ ნაწილში ჩნდება. წიგნის ტექსტის მიხედვით, იგი თბილისში გაზრდილი დიაკონია და საჰაკ ამირას ძის, ისმაილის, გარემოცვასთან არის დაკავშირებული.',
    story:'გვ. 142-ზე, ანჩის ეპისკოპოსის გარდაცვალების შემდეგ, ცქირი აშოტ კურაპალატისგან ანჩის საყდარს ითხოვს და მას ძალით იკავებს. გრიგოლი და კლარჯეთის სხვა მამები მის უწესობას ამხელენ. ცქირი გრიგოლს უპირისპირდება და ხანძთის წინააღმდეგ მოქმედებასაც ცდილობს.',
    relations:'იუპიტერთანაა დაკავშირებული, რადგან ცქირი აშოტისგან ითხოვს ანჩის საყდარს. იგი აშოტის მოკავშირედ არ უნდა გავიგოთ — პროფილში წარმოდგენილია როგორც გრიგოლის მოწინააღმდეგე.'
  }
];

const grigol = {
  id:'grigol', number:0, name:'გრიგოლ ხანძთელი', short:'გრიგოლი', type:'მზე · მთავარი პერსონაჟი', era:'VIII–IX საუკუნეები · თხზულების მიხედვით 102 წლისა გარდაიცვალა',
  place:'გვ. 98 — გრიგოლ ხანძთელის ყრმობა და სასულიერო ცხოვრების პირველი ეტაპი', chapter:'გვ. 98 — გრიგოლის ყრმობა',
  chapterLinks:[bookLink(98,'გრიგოლ ხანძთელის ყრმობა და სასულიერო ცხოვრების პირველი ეტაპი'),bookLink(101,'სასულიერო ცხოვრების ახალი გზა – ქართლიდან გაპარვა'),bookLink(102,'ხუედიოსთან შეხვედრა და მონასტრის მშენებლობის დაწყება'),bookLink(128,'ჯავახეთის კრება და ეფრემის ღვაწლი'),bookLink(144,'გრიგოლ ხანძთელის გარდაცვალება')],
  connection:'ტაო-კლარჯეთის სამონასტრო ცხოვრების სულიერი წინამძღოლი', subtitle:'ხანძთისა და შატბერდის აღმაშენებელი',
  description:'გრიგოლ ხანძთელი გიორგი მერჩულეს თხზულების მთავარი გმირია — VIII–IX საუკუნეების ქართველი სასულიერო მოღვაწე, მოძღვარი და მონასტერთა აღმაშენებელი. იგი წარჩინებული და მართლმორწმუნე ოჯახის შვილი იყო; ნერსე ერისთავის კარზე, დედოფლის — თავისი მამიდის — მზრუნველობით იზრდებოდა. ბავშვობიდან გამოირჩეოდა მარხვით, თავშეკავებითა და სწავლის სიყვარულით.',
  story:'გრიგოლმა ფარულად დატოვა ქართლი და საბასთან, თეოდორესა და ქრისტეფორესთან ერთად ოპიზაში წავიდა. შემდეგ ხანძთაში მივიდა, ხუედიოსს შეხვდა და მონასტრის მშენებლობას შეუდგა. მოგვიანებით დააარსა და განავითარა სხვა სავანეებიც, მათ შორის შატბერდი და უბე; მოწაფეებს სულიერად ზრდიდა და საჭიროებისას საერო ხელისუფალთაც ამხელდა. ეფრემი მის მოწაფეთა შორის იყო და მოგვიანებით აწყურის ეპისკოპოსი გახდა. სასწავლო წიგნის მიხედვით, თხზულებაში გრიგოლი 102 წლის ასაკში გარდაიცვალა.',
  relations:'გრიგოლი აერთიანებს მონაზვნურ საძმოს, მონასტრების აღმაშენებლებსა და საერო შემწეებს. იგი პატივს სცემს მმართველებს, როცა ისინი ეკლესიასა და საზოგადოებას ეხმარებიან, მაგრამ არ ერიდება მათ მხილებას, თუ ზნეობრივ ან საეკლესიო წესს არღვევენ.'
};

const allEntries = [grigol, ...planets.flatMap(planet => [
  planet,
  ...satellites.filter(item => item.parentId === planet.id)
])];

const galaxyScreen = document.getElementById('galaxyScreen');
const profileScreen = document.getElementById('profileScreen');
const planetLayer = document.getElementById('planetLayer');
const solarSystem = document.getElementById('solarSystem');
let currentIndex = 0;
let previousFocus = null;
const $ = id => document.getElementById(id);

function makeStars(){
  const layer = $('starfield');
  const fragment = document.createDocumentFragment();
  for(let i=0;i<115;i++){
    const star=document.createElement('span'); star.className='tiny-star';
    const x=(i*47.73+11)%100, y=(i*31.17+7)%100;
    const s=i%11===0?2.2:(i%3===0?1.5:1);
    star.style.cssText=`left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(i%13)*-.37}s;opacity:${.24+(i%5)*.13}`;
    fragment.appendChild(star);
  }
  layer.appendChild(fragment);
}

function buildPlanets(){
  const rx=[13,19,25,31,37,43,49];
  const ry=[12,17,22,27,32,37,42];
  planets.forEach((item,i)=>{
    const system=document.createElement('div');
    system.className='planet-system';
    system.style.left=`${50+rx[i]*Math.cos(item.angle*Math.PI/180)}%`;
    system.style.top=`${50+ry[i]*Math.sin(item.angle*Math.PI/180)}%`;

    const button=document.createElement('button');
    button.type='button';
    button.className=`planet planet-${item.texture}`;
    button.dataset.id=item.id;
    button.setAttribute('aria-label',`${item.realPlanet}, მზიდან ${item.number}-ე პლანეტა: ${item.name}`);
    button.style.setProperty('--planet',item.color);
    button.style.setProperty('--planet-size',`${42+(i%3)*3}px`);
    button.innerHTML=`<span class="planet-number">${String(item.number).padStart(2,'0')}</span><span class="planet-name-tag">${item.realPlanet}</span><span class="planet-tooltip">${item.name}</span>`;
    button.addEventListener('click',()=>openProfile(item.id,button));
    system.appendChild(button);

    const linked=satellites.filter(moon=>moon.parentId===item.id);
    if(linked.length){
      const orbit=document.createElement('div');
      orbit.className='moon-orbit';
      const radius=linked.length>=3?54:(linked.length===2?46:39);
      orbit.style.setProperty('--moon-orbit-w',`${radius*2+10}px`);
      orbit.style.setProperty('--moon-orbit-h',`${Math.round(radius*1.55)}px`);
      system.appendChild(orbit);
      linked.forEach((moon,j)=>{
        const moonButton=document.createElement('button');
        moonButton.type='button';
        moonButton.className='moon-button';
        moonButton.dataset.id=moon.id;
        const angle=(-90+(360/linked.length)*j)*Math.PI/180;
        moonButton.style.left=`calc(50% + ${Math.cos(angle)*radius}px)`;
        moonButton.style.top=`calc(50% + ${Math.sin(angle)*radius*.72}px)`;
        moonButton.innerHTML=`<span class="moon-mark">${moon.short.trim().charAt(0)}</span><span class="moon-label">${moon.short}</span>`;
        moonButton.title=`${moon.name} · პირველი გამოჩენა: ${moon.chapter}`;
        moonButton.setAttribute('aria-label',`${moon.name}, ${moon.chapter} — ${item.realPlanet}-ის თანამგზავრი. პროფილის გახსნა`);
        moonButton.addEventListener('click',event=>{
          event.stopPropagation();
          openProfile(moon.id,moonButton);
        });
        system.appendChild(moonButton);
      });
    }
    planetLayer.appendChild(system);
  });
}

function setupDraggablePanel(panelId,handleId,draggingClass){
  const panel=$(panelId);
  const handle=$(handleId);
  if(!panel||!handle)return;

  handle.tabIndex=0;
  let drag=null;
  const bounds=()=>galaxyScreen.getBoundingClientRect();
  const place=(left,top)=>{
    const area=bounds();
    const maxLeft=Math.max(area.left+8,area.right-panel.offsetWidth-8);
    const maxTop=Math.max(area.top+8,area.bottom-panel.offsetHeight-8);
    const boundedLeft=Math.max(area.left+8,Math.min(maxLeft,left));
    const boundedTop=Math.max(area.top+8,Math.min(maxTop,top));
    panel.style.left=`${boundedLeft-area.left}px`;
    panel.style.top=`${boundedTop-area.top}px`;
    panel.style.right='auto';
    panel.style.bottom='auto';
  };

  handle.addEventListener('pointerdown',event=>{
    if(event.target.closest('button')||event.button!==0)return;
    const rect=panel.getBoundingClientRect();
    place(rect.left,rect.top);
    drag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,left:rect.left,top:rect.top};
    panel.classList.add(draggingClass);
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  handle.addEventListener('pointermove',event=>{
    if(!drag||drag.pointerId!==event.pointerId)return;
    place(drag.left+(event.clientX-drag.startX),drag.top+(event.clientY-drag.startY));
  });
  const stopDrag=event=>{
    if(!drag||(event&&drag.pointerId!==event.pointerId))return;
    drag=null;
    panel.classList.remove(draggingClass);
  };
  handle.addEventListener('pointerup',stopDrag);
  handle.addEventListener('pointercancel',stopDrag);
  handle.addEventListener('lostpointercapture',stopDrag);
  handle.addEventListener('keydown',event=>{
    const moves={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]};
    const move=moves[event.key];
    if(!move)return;
    const rect=panel.getBoundingClientRect();
    place(rect.left+move[0],rect.top+move[1]);
    event.preventDefault();
  });
}

function setupLegendCard(){
  setupDraggablePanel('legendCard','legendHandle','is-dragging');
}

function openProfile(id,trigger){
  const index=allEntries.findIndex(item=>item.id===id);
  if(index<0)return;
  currentIndex=index; previousFocus=trigger||document.activeElement;
  const entry=allEntries[index];
  solarSystem.classList.add('is-zooming');
  galaxyScreen.classList.remove('is-active');
  profileScreen.classList.add('is-active','is-entering');
  profileScreen.setAttribute('aria-hidden','false');
  galaxyScreen.setAttribute('aria-hidden','true');
  renderProfile(entry);
  window.setTimeout(()=>profileScreen.classList.add('is-ready'),60);
  window.setTimeout(()=>$('backButton').focus({preventScroll:true}),420);
}

function renderProfile(entry){
  $('profileType').textContent=entry.kind==='satellite'?`თანამგზავრი · ${entry.parentPlanet}`:(entry.realPlanet?`${entry.realPlanet} · ${entry.type}`:(entry.type||'მთავარი პერსონაჟი'));
  $('profileEra').textContent=entry.era||'';
  $('profileTitle').textContent=entry.name;
  $('profileSubtitle').textContent=entry.subtitle||'';
  $('profileDescription').textContent=entry.description||'';
  $('profilePlace').textContent=entry.place||entry.chapter||'';
  const linksWrap=$('profileChapterLinks');
  linksWrap.replaceChildren();
  (entry.chapterLinks||[]).forEach(link=>{
    const anchor=document.createElement('a');
    anchor.className='chapter-link';
    anchor.href=link.url;
    anchor.target='_blank';
    anchor.rel='noopener noreferrer';
    anchor.setAttribute('aria-label',`${link.label} — გაიხსნება ახალ ჩანართში`);
    const label=document.createElement('span');
    label.textContent=link.label;
    const arrow=document.createElement('span');
    arrow.className='chapter-link-arrow';
    arrow.setAttribute('aria-hidden','true');
    arrow.textContent='↗';
    anchor.append(label,arrow);
    linksWrap.appendChild(anchor);
  });
  $('profileConnection').textContent=entry.connection||'';
  $('profileStory').textContent=entry.story||'';
  $('profileRelations').textContent=entry.relations||'';
  const progress=entry.id==='grigol'?'მზე':entry.kind==='satellite'?`თანამგზავრი · ${entry.parentPlanet}`:entry.number?`${entry.realPlanet} · ${String(entry.number).padStart(2,'0')} / 07`:'';
  $('profileCounter').textContent=progress;
  $('profileSequence').textContent=entry.id==='grigol'?'მთავარი გმირი':entry.kind==='satellite'?`თანამგზავრი · ${entry.chapter}`:`მთავარი პერსონაჟი · ${currentIndex} / ${allEntries.length-1}`;
  $('artIndex').textContent=entry.id==='grigol'?'მზე · მთავარი':entry.kind==='satellite'?`თანამგზავრი · ${entry.parentPlanet}`:`${entry.realPlanet} · პლანეტა ${String(entry.number).padStart(2,'0')}`;
  $('artName').textContent=entry.id==='grigol'?'სულიერი წინამძღოლი':entry.short||entry.name;
  const image=$('profileImage'),fallback=$('portraitFallback'),frame=$('portraitFrame');
  if(entry.id==='grigol'){
    image.src=grigolPortrait; image.alt='გრიგოლ ხანძთელის ისტორიული ქართული მინიატურა';
    image.classList.remove('is-hidden'); fallback.style.display='none'; frame.classList.remove('generic-art');
  }else{
    image.removeAttribute('src'); image.classList.add('is-hidden'); fallback.style.display='flex';
    fallback.querySelector('span').textContent=entry.name.trim().charAt(0);
    fallback.querySelector('small').textContent=entry.short||entry.name;
    frame.classList.add('generic-art');
  }
  const dots=$('navDots'); dots.innerHTML='';
  // navigation markers are compact and represent the complete chronological list.
  allEntries.forEach((item,i)=>{
    const dot=document.createElement('button'); dot.type='button';
    dot.className=i===currentIndex?'active':'';
    dot.setAttribute('aria-label',`${item.name} — გახსნა`); dot.title=item.name;
    dot.addEventListener('click',()=>{currentIndex=i;renderProfile(allEntries[i]);animateContent();});
    dots.appendChild(dot);
  });
  $('prevButton').disabled=currentIndex===0;
  $('nextButton').disabled=currentIndex===allEntries.length-1;
  $('profileContent').scrollTop=0;
  animateContent();
}

function animateContent(){
  const content=$('profileContent'); content.style.animation='none'; void content.offsetWidth; content.style.animation='';
}
function closeProfile(){
  profileScreen.classList.remove('is-active','is-ready'); profileScreen.classList.add('is-entering');
  profileScreen.setAttribute('aria-hidden','true'); galaxyScreen.classList.add('is-active');
  galaxyScreen.setAttribute('aria-hidden','false'); solarSystem.classList.remove('is-zooming');
  window.setTimeout(()=>{if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus({preventScroll:true});},350);
}
function moveProfile(delta){
  const next=Math.max(0,Math.min(allEntries.length-1,currentIndex+delta));
  if(next===currentIndex)return; currentIndex=next; renderProfile(allEntries[currentIndex]);
}
function openGuide(){ $('guideModal').classList.add('is-open'); $('guideModal').setAttribute('aria-hidden','false'); $('closeGuide').focus({preventScroll:true}); }
function closeGuide(){ $('guideModal').classList.remove('is-open'); $('guideModal').setAttribute('aria-hidden','true'); $('helpButton').focus({preventScroll:true}); }

setupLegendCard();
$('sunButton').addEventListener('click',()=>openProfile('grigol',$('sunButton')));
$('startButton').addEventListener('click',()=>openProfile('grigol',$('startButton')));
$('backButton').addEventListener('click',closeProfile);
$('prevButton').addEventListener('click',()=>moveProfile(-1));
$('nextButton').addEventListener('click',()=>moveProfile(1));
$('helpButton').addEventListener('click',openGuide);
$('closeGuide').addEventListener('click',closeGuide);
$('closeGuideStart').addEventListener('click',closeGuide);
$('guideModal').addEventListener('click',event=>{if(event.target===$('guideModal'))closeGuide();});
$('profileImage').addEventListener('error',()=>{ $('profileImage').classList.add('is-hidden'); $('portraitFallback').style.display='flex'; });
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if($('guideModal').classList.contains('is-open'))closeGuide();
    else if(profileScreen.classList.contains('is-active'))closeProfile();
  }
  if(profileScreen.classList.contains('is-active')&&!event.altKey&&!event.ctrlKey&&!event.metaKey){
    if(event.key==='ArrowLeft')moveProfile(-1);
    if(event.key==='ArrowRight')moveProfile(1);
  }
});

makeStars();
buildPlanets();
