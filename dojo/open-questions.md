# Open questions for the owner

Purpose: every question the sources could not answer, numbered once, grouped, in Bulgarian (to send to the owner) and English (for the team), with why it matters and the conservative default the site uses until the owner answers. Every OWNER-CONFIRM in the other dojo/ files points here with its Q number. When the owner answers, update the source file, change the status to `confirmed (source: owner chat, <date>)` and mark the question answered here.

Last verified: 2026-10-13

Bulgarian questions use the formal "вие", short sentences, no dashes. Paths are relative to the repo root.

Status of all questions below: OPEN, no owner answer yet.

## A. Pricing

**Q1. Безплатната първа тренировка**
- BG: Безплатната първа тренировка важи ли за всеки, за всяка група и само веднъж на човек? Трябва ли предварително записване?
- EN: Is the free first class for everyone, in every group, once per person? Is booking required?
- Why: it is the main promise on the home page, `/free-training`, meta descriptions and the footer button (offer-and-pricing.md §1).
- Default now: free for the person who signs up, in the group chosen after a phone call. No other conditions are stated.

**Q2. Цени за възрастни**
- BG: Колко струват тренировките за възрастни (на месец и на тренировка)? Различава ли се цената за сутрешните часове?
- EN: What do adult classes cost (per month and per class)? Does the morning class cost differ?
- Why: top visitor question; needed for FAQ, `/програма`, JSON-LD `priceRange`.
- Default now: no price shown. Copy says prices are given by phone or at the first visit.

**Q3. Цени за деца**
- BG: Колко струват тренировките за деца? Има ли отделна цена за неделния час, когато децата тренират заедно с възрастните?
- EN: What do kids' classes cost? Is the Sunday mixed class priced separately?
- Why: parents decide on price and age; kids are a main audience.
- Default now: no price shown.

**Q4. Отстъпки**
- BG: Има ли отстъпки за семейства, братя и сестри, студенти, пенсионери или при плащане за няколко месеца напред?
- EN: Are there discounts for families, siblings, students, pensioners or paying several months ahead?
- Why: removes a common objection; must not be implied without confirmation.
- Default now: no discount mentioned.

**Q5. Плащане и валута**
- BG: Как се плаща (в брой, с карта, по банков път)? Кога се плаща? Има ли такса за записване или осигуровка? В какви пари да показваме цените (лева, евро)?
- EN: How do people pay (cash, card, transfer), when, and is there a registration or insurance fee? Which currency should prices use?
- Why: Wix currency was BGN, the 2026 seminar fee is in EUR, the 2024 course price in лв (offer-and-pricing.md §2).
- Default now: nothing stated.

**Q6. Курс за начинаещи днес**
- BG: Курсът за начинаещи в момента ли върви? Кога е следващото начало, колко занимания са, каква е цената и от каква възраст е? Има ли отделен курс за деца?
- EN: Is the beginners' course running now? Next start date, number of classes, price, minimum age? Is there a separate kids' course?
- Why: `/курс` has no dates. The 2024 course was 20 classes, 130 лв, over 16 years (past fact). The 2025 posts say "нов курс", "малки и големи", without details.
- Default now: no dates or price. 130 лв not shown.

**Q7. Кимоно (ги) и изпити**
- BG: Кога да си купят кимоно начинаещите? Колко струва и откъде се купува? Има ли ги за заемане? Колко струва изпит за степен?
- EN: When should beginners buy a gi, what does it cost, where, can one be borrowed? What does a grading cost?
- Why: first-class copy says "кимоно не е нужно", which was written by the migration team, not from Wix.
- Default now: "Кимоно не е нужно за първата тренировка" stays; nothing about later.

## B. People

**Q8. Сенсей Гетов: данни за публикуване**
- BG: Потвърждавате ли, че Тодор Гетов е VI Дан Айкикай, започнал е през 1990 г. и е основател? Кой е бил негов учител и от кога преподава?
- EN: Please confirm Todor Getov is 6th Dan Aikikai, began in 1990 and is the founder. Who was his teacher, since when does he teach?
- Why: trust section; lineage is empty (people.md §1).
- Default now: only VI Dan and "практикува от 1990 г.".

**Q9. Други инструктори**
- BG: Кои други инструктори или помощници водят тренировки (детска група, сутрешна група)? Как се казват, какви степени имат, и можем ли да ги назовем? Сенсей Гетов води ли всяка тренировка?
- EN: Which other instructors or assistants teach (kids, morning)? Names, ranks, permission to name them? Does Sensei Getov lead every class?
- Why: the newest post says "професионални инструктори"; no name appears in any source.
- Default now: "инструктор", no names.

**Q10. Гост-шихан**
- BG: Може ли да назоваваме Шихан Андрю Сато, Леонардо Саканаши и да повтаряме текста за тях? Идват ли всяка година? Откога точно идва Сато в България (постът казва 25 години)?
- EN: May we name Shihan Sato and Sakanashi and repeat the text about them? Do they come every year? Since when has Sato visited Bulgaria?
- Why: published in the dojo's own post; people.md and history.md repeat it.
- Default now: repeat the post wording only.

## C. Schedule and holidays

**Q11. Актуална ли е програмата?**
- BG: Актуална ли е седмичната програма (9 часа)? Подходящи ли са всички часове за начинаещи, включително сутрешният в 7:00? Кога за последно се е променяла?
- EN: Is the 9-class weekly timetable current? Are all classes beginner-friendly, including 07:00? When did it last change?
- Why: schedule.ts drives the site, the "next class" chip and JSON-LD.
- Default now: schedule.ts as is.

**Q12. Възрасти по групи**
- BG: От каква до каква възраст е детската група (постът от март 2025 казва 6 до 12 години)? Има ли група за тийнейджъри? От каква възраст се записват възрастни? Има ли горна граница?
- EN: Age range of the kids' group (March 2025 post said 6 to 12)? A teen group? Minimum age for adults? Any upper limit?
- Why: first parent question; the 2024 course was "над 16 г.".
- Default now: "малки деца" and "възрастни", no numbers except the 2025 post date.

**Q13. Неделя: смесена група (деца и възрастни заедно)**
- BG: Как протича неделният час? Родителите ли тренират с децата, или са отделни групи на един татами? От каква възраст са децата?
- EN: How does the Sunday class work? Parents with kids, or separate groups on one mat? Kids' age?
- Why: the timetable label is "Малки деца и възрастни".
- Default now: "заедно, неделя 10:00".

**Q14. Как протича часът**
- BG: Колко рано да идват начинаещите? Какво точно правят в първия час (загрявка, падане, техника по двойки)? Часът един астрономически час ли е?
- EN: How early should newcomers arrive? What do they do in the first hour? Is the class a full 60 minutes?
- Why: first-class.md is mostly DRAFT because nothing describes the hour.
- Default now: "един час", "основите, стойка, движение, падане" (site copy by the migration team).

**Q15. Празници и лято**
- BG: Работите ли на официални празници и през лятото (август, края на декември)? Как обявявате промените?
- EN: Is the dojo open on public holidays and in summer? How are changes announced?
- Why: the site shows a fixed weekly timetable and a "next class" chip.
- Default now: fixed timetable; DRAFT holiday text only in policies.md.

**Q16. Понеделник и петък, свободна практика**
- BG: Понеделник и петък почивни ли са наистина? Има ли свободна практика или отворена зала? Курсът казва "заниманията се провеждат всеки ден": вярно ли е? Нужна ли е резервация за всеки час и има ли ограничение на броя?
- EN: Are Monday and Friday really rest days? Any open mat? The 2024 post says classes run "every day": true? Is booking needed for each class, and is there a group size limit?
- Why: code says rest days 1 and 5, and the JSON-LD hours come from class slots.
- Default now: no promise of other times.

**Q17. Семинари**
- BG: Кога е следващият летен лагер и колко струва? Имало ли е лагер през 2025 г.? Има ли отстъпки за членове? Кои други семинари предстоят?
- EN: Dates and fee of the next summer camp? Was there a 2025 camp? Member discounts? Other upcoming seminars?
- Why: only the 2026 camp (5 to 7 June, 100 EUR) is documented; `/event-list` is empty.
- Default now: no future date shown.

## D. Location

**Q18. Вход, етаж, достъпност, пощенски код**
- BG: Откъде се влиза в ССБ „Успех“ и как се стига до 4-ия етаж? Има ли асансьор? Какъв е пощенският код? Можете ли да ни дадете снимка на входа?
- EN: Which entrance, how to reach the 4th floor, lift or stairs, postal code, a photo of the entrance?
- Why: newcomers get lost; location.md has no directions.
- Default now: address and "4-и етаж" only.

**Q19. Паркиране**
- BG: Къде се паркира и безплатно ли е?
- EN: Where to park, free or paid?
- Why: car users ask first.
- Default now: nothing.

**Q20. Градски транспорт и ориентир**
- BG: Кои линии и спирки са най-близо? Какъв е най-лесният ориентир наблизо?
- EN: Nearest bus lines and stops? An easy landmark?
- Why: directions text.
- Default now: nothing.

**Q21. Съблекални и екипировка в залата**
- BG: Има ли съблекални, душове и шкафчета? Тренира ли се бос? Какво да носят хората (кърпа, вода, чехли)?
- EN: Changing rooms, showers, lockers? Barefoot practice? What to bring (towel, water, slippers)?
- Why: first-class.md lines are DRAFT.
- Default now: nothing.

**Q22. Точен пин и име на сградата**
- BG: Верни ли са координатите 43.228467, 27.897263 (входът на залата)? Какво означава „ССБ“ (пълното име на сградата)? Залата наета ли е и постоянен ли е адресът?
- EN: Is the pin 43.228467, 27.897263 the hall entrance? What does "ССБ" stand for? Is the hall rented, is the address stable?
- Why: JSON-LD geo, Google Maps button, Google Business Profile.
- Default now: coordinates from the Wix map widget.

**Q23. Родители и зрители**
- BG: Могат ли родителите да гледат тренировката и къде чакат? Може ли новодошъл само да гледа първия път?
- EN: May parents watch, and where do they wait? May a newcomer just watch the first time?
- Why: FAQ item and first-class copy.
- Default now: "ела, виж залата" only.

## E. Policies

**Q24. Закрила на децата**
- BG: Как се наблюдават децата по време на час? Има ли втори възрастен? Има ли първа помощ и обучение за работа с деца? Как се уведомяват родителите при болест или травма? Родителят остава ли в залата?
- EN: How are kids supervised? A second adult? First aid and child-work training? How are parents told about illness or injury? May parents stay?
- Why: the site calls the kids' group "безопасна среда"; no evidence exists (policies.md §2).
- Default now: no safeguarding promises beyond the existing site sentence.

**Q25. Отмяна и отсъствия**
- BG: Какво става, ако човек не дойде на безплатната тренировка или иска да прекъсне членството? Има ли замразяване или връщане на пари?
- EN: What happens if someone misses a free class or wants to stop membership? Freeze or refund?
- Why: FAQ "Мога ли да се откажа?" (faq.md §4.5).
- Default now: "Решете спокойно" only.

**Q26. Здраве и контузии**
- BG: Нужна ли е медицинска бележка или декларация? Какво да казват хората с контузии или заболявания?
- EN: Is a medical note or declaration needed? What should people with injuries say?
- Why: safety FAQ.
- Default now: "кажете на инструктора", DRAFT.

**Q27. Снимки и видео**
- BG: Имате ли съгласие от членовете и родителите за снимките и видеата в сайта и социалните мрежи? Какво е правилото за снимки на деца?
- EN: Is there consent for photos and videos of members and children on the site and social media? Rule for kids' photos?
- Why: the site shows many real photos, including children.
- Default now: no rule published.

**Q28. Политика за поверителност**
- BG: Съгласни ли сте със страницата за поверителност: 12 месеца съхранение, без реклама и продажба на данни, без проследяващи бисквитки? Кой е администратор на данните и ще ползвате ли външна услуга за имейли (Resend)?
- EN: Do you accept the privacy page: 12-month retention, no advertising or data sales, no tracking cookies? Who is the data controller, will an email service (Resend) be used?
- Why: the page was written by the migration team and is flagged "review with the dojo".
- Default now: page as shipped, October 2026.

**Q29. Пояси и изпити**
- BG: Има ли изпити за степени (кю) и цветни пояси, и за деца? Колко често, кой изпитва, колко струват?
- EN: Are there kyu gradings and coloured belts, also for kids? How often, who examines, fees?
- Why: FAQ item on belts (faq.md §5.1).
- Default now: only "дан степени в AWA".

**Q30. Правила и екипировка**
- BG: Какви са правилата в залата (поздрав, бижута, нокти, дълга коса, хигиена, обувки)? Какво да носи детето?
- EN: House rules (greeting, jewellery, nails, long hair, hygiene, footwear)? What should a child bring?
- Why: first-class.md DRAFT lines.
- Default now: DRAFT only.

## F. Contact channels

**Q31. Viber и WhatsApp**
- BG: Имате ли Viber или WhatsApp на телефона +359 888 005561? Да го показваме ли?
- EN: Is there Viber or WhatsApp on +359 888 005561, and may we show it?
- Why: design research recommends a messenger option next to the phone.
- Default now: phone and email only.

**Q32. Google Business Profile**
- BG: Имате ли профил в Google Maps (Google Business Profile)? Можем ли да получим достъп, за да го сверим с адреса, часовете и телефона?
- EN: Is there a Google Business Profile, and can we get access to align name, address, hours and phone?
- Why: NAP must match exactly (docs/MIGRATION.md §6).
- Default now: not found.

**Q33. Основен имейл**
- BG: Продължава ли да се чете shiseikan_varna@abv.bg? Да заменим ли него с shiseikan.dojo.varna@gmail.com в двете публикации, където още стои?
- EN: Is shiseikan_varna@abv.bg still read? May we replace it with the gmail address in the two posts that still show it?
- Why: facts.md §3 email discrepancy; decision of 2026-10-11 covers site chrome only.
- Default now: gmail everywhere in the chrome; posts unchanged.

**Q34. Срок за отговор**
- BG: Можете ли да обещаете отговор "до един работен ден" след заявка от формуляра?
- EN: Can the dojo promise a reply "within one working day" after a form request?
- Why: form success message promises it.
- Default now: promise stays in the form copy (needs confirming).

**Q35. Официални социални канали**
- BG: Facebook групата и Instagram профилът @aikidoshiseikan официалните ли са? Има ли Facebook страница, YouTube или друг канал?
- EN: Are the Facebook group and Instagram @aikidoshiseikan the official channels? Any Facebook page, YouTube or others?
- Why: JSON-LD `sameAs`, footer, contact card.
- Default now: those two links.

## G. Reviews and testimonials

**Q36. Отзиви от членове**
- BG: Имате ли реални отзиви от членове или родители, които можем да публикуваме с име (или само с малко име) и тяхно разрешение?
- EN: Do you have real member or parent testimonials we can publish, with permission and in what name form?
- Why: trust section; none exists.
- Default now: none shown.

**Q37. Google отзиви**
- BG: Има ли Google отзиви и колко? Разрешавате ли да ги цитираме?
- EN: Are there Google reviews, how many, may we quote them?
- Why: do not mark up own reviews as JSON-LD `aggregateRating` (seo.md).
- Default now: none.

**Q38. Числа за гордост**
- BG: Колко ученици тренират сега? Можем ли да показваме число? Потвърждавате ли "50+ доджота в AWA" и "9 тренировки седмично"?
- EN: How many students train now, may we show a number? Confirm "50+ dojos in AWA" and "9 classes a week"?
- Why: home page stats band.
- Default now: stats from the post (50+) and the timetable (9). No student count.

## H. Legal and insurance

**Q39. Правна форма**
- BG: Каква е правната форма на доджото (сдружение, фирма, ЕТ) и какво име и номер (ЕИК) да посочваме в поверителността и долния колонтитул?
- EN: What is the dojo's legal form and the name and registration number to show in the privacy page and footer?
- Why: GDPR data controller (policies.md §1).
- Default now: "Шисейкан Айкидо Доджо, Варна".

**Q40. Застраховка**
- BG: Има ли застраховка за отговорност или злополука за обучаваните, особено за деца?
- EN: Is there liability or accident insurance for students, especially children?
- Why: safety FAQ and the kids' statement.
- Default now: nothing claimed.

**Q41. Връзка с Айкикай и AWA**
- BG: Разрешавате ли да пишем "Aikikai" и "част от Aikido World Alliance" на сайта? Имате ли сертификат или писмо, които можем да покажем (VI Дан, членство в AWA)?
- EN: May the site say "Aikikai" and "member of AWA"? Is there a certificate or letter we can show (6th Dan, AWA membership)?
- Why: the Aikikai link is a claim in the dojo's own post, not independently shown.
- Default now: repeat the post wording only.

**Q42. Партньори**
- BG: Разрешават ли партньорите (9 логота) да се показват и дали списъкът е актуален?
- EN: Do the partners (9 logos) agree to be shown, and is the list current?
- Why: `/спонсори` page and the 2026 post credit them.
- Default now: shown as on Wix.

## I. Founding year and experience

**Q43. Година на основаване**
- BG: През коя година е основано Шисейкан Айкидо Доджо? Можем ли да пишем 1995? Какво се случи на 30-годишнината и какво е историята до 2024 г.?
- EN: In which year was the dojo founded? May we say 1995? What happened at the 30th anniversary, and what is the history before 2024?
- Why: 1995 is derived from a post title only; it feeds the home stat and JSON-LD `foundingDate`.
- Default now: 1995 in code (flagged); no "years of the dojo" in new text.

**Q44. Години опит на Сенсей и числото 30 на началната страница**
- BG: Верно ли е "над 35 години опит" за Сенсей Гетов (от 1990 г.)? Да пишем ли "над 30 години" вместо "30" за доджото на началната страница?
- EN: Is "over 35 years of experience" correct for Sensei Getov (since 1990)? Should the home stat say "over 30 years" instead of "30"?
- Why: Wix had "[XX]"; migration wrote "над 35"; in October 2026 a 1995 founding means 31 years.
- Default now: "над 35 години" and "30" as in src/content/home.ts.

## Summary count

52 questions (44 sourced from the code and posts, 8 added during the overnight redesign: Q45 to Q52): Pricing 7, People 3, Schedule/holidays 7, Location 6, Policies 7, Contact channels 5, Reviews 3, Legal/insurance 4, Founding/experience 2.

## Photos and media (added during the overnight redesign)

**Q45. Портрет на Сенсей Тодор Гетов**
- BG: Имате ли качествена снимка на Сенсей Тодор Гетов (портрет или на татамито), която да използваме в секцията за инструктора? Има ли други инструктори за снимка?
- EN: Do you have a good portrait or mat photo of Sensei Todor Getov for the instructor section? Photos of other instructors?
- Why: no solo portrait exists in the curated library (dojo/photos.md); the instructor section currently uses a children's group photo.
- Default now: the group photo with Sensei and the children.

**Q46. Съгласие за снимки на деца**
- BG: Имате ли съгласие от родителите за публикуване на снимки на деца (лица отблизо)? Кои снимки да махнем?
- EN: Do you hold parental consent to publish close-up photos of children? Which photos should be removed?
- Why: the gallery and kids sections use photos with identifiable children.
- Default now: only wide group shots of children; close-ups excluded (dojo/photos.md DO-NOT-USE list).

## Home page (added during the P5a implementation)

**Q47. Кога и кой вдига телефона**
- BG: В кои дни и часове отговаряте на +359 888 005561 и ако не вдигнете, връщате ли обаждането? Кой отговаря освен Сенсей Гетов?
- EN: On which days and hours do you answer +359 888 005561, and do you call back if you miss a call? Who answers besides Sensei Getov?
- Why: the home FAQ answers "Мога ли първо да се обадя?" with "Да" and the head instructor's number (confirmed phone contact, dojo/people.md); no hours or call-back promise are printed until answered.
- Default now: "Да. Обадете се на +359 888 005561. Това е телефонът на главния инструктор Тодор Гетов."

## Inner pages (added during P5c)

**Q48. Потвърждавате ли часа по телефона?**
- BG: След като някой попълни формата за безплатна тренировка, вие ли се обаждате и уговаряте ден и час, или избраният час от програмата се смята за потвърден?
- EN: After someone sends the free class form, do you call back to agree a day and time, or does the class chosen from the timetable count as booked?
- Why: an add-to-calendar file (.ics) would promise a time the dojo has not confirmed, so none is built. The form only requests a class and the page says "Ще ви се обадим, за да изберем удобен ден".
- Default now: no calendar file; the confirmation text says the dojo will get in touch.

**Q49. Идват ли при вас хора, които са тренирали другаде?**
- BG: Какво казвате на човек, който вече е тренирал айкидо в друго доджо? Признавате ли степента му, може ли да се включи във вече започнала група?
- EN: What do you tell someone who has already trained aikido in another dojo? Do you recognise their grade, can they join a group that has already started?
- Why: the schedule and course pages carry the line "Тренирали сте другаде? Обадете ни се" with the phone number and promise nothing about grades or joining mid-course.
- Default now: only an invitation to call.

**Q50. Нужна ли е зона за членове?**
- BG: Старият сайт имаше страница "Членове" без съдържание (приложение на Wix). Искате ли вход за членове (график, такси, обяви), или страницата да остане само с контакти?
- EN: The old site had an empty "Members" page (a Wix app). Do you want a members sign-in (timetable, fees, notices), or should the page stay a contact page?
- Why: the new page says honestly that the site has no sign-in and points to the schedule, the news and the contact details.
- Default now: contact page, no sign-in.

## Additional questions (overnight)

**Q51. Ваучери, фирмени и женски курсове**
- BG: Предлагате ли (или искате да предлагате) подаръчни ваучери, фирмени тренировки или курс по самозащита само за жени? Ако да, при какви условия?
- EN: Do you offer, or want to offer, gift vouchers, corporate classes or a women-only self-defence course, and on what terms?
- Why: common requests in Varna; nothing may be published without confirmation.
- Default now: nothing is mentioned.

**Q52. Видеото на курса: има ли говор?**
- BG: Видеото в публикацията за курса от 2024 г. има звукова следа. Говори ли някой в него? Ако да, можете ли да дадете текста, за да добавим субтитри или транскрипция?
- EN: The 2024 course video has an audio track. Does anyone speak in it? If so, please send the text so we can add captions or a transcript.
- Why: accessibility (WCAG 1.2). The clip is 19 seconds and used only in that post.
- Default now: the video plays with controls and no captions.

## Redesign v3 questions (2026-10-14)

**Q53. Публични източници, които си противоречат**
- BG: В интернет има различни данни: адрес "бул. Сливница 201" в справочника на AWA (сайтът ползва ул. „Петко Стайнов“ 3), име "Toshko Getov" в AWA и Instagram, отделно доджо "Shiseikan Sofia" със същия инструктор, години на основаване 1995, 2005 или 1998 (Плевен) и 2007 (Варна), летен лагер 4 до 7 юни или 5 до 7 юни 2026. Кое е вярно и искате ли да поправим справочника на AWA?
- EN: Public sources disagree: address "Bul. Slivnitsa 201" in the AWA directory (the site uses 3 Petko Staynov St.), the name "Toshko Getov" on AWA and Instagram, a separate "Shiseikan Sofia" dojo under the same instructor, founding years 1995, 2005 or 1998 (Pleven) then 2007 (Varna), and summer camp dates 4 to 7 or 5 to 7 June 2026. Which is right, and should the AWA directory be corrected?
- Why: search engines compare the site with these listings (NAP consistency); the new site prints none of the disputed facts. Source: docs/redesign-v3/research.md §1.
- Default now: the site keeps ул. „Петко Стайнов“ 3, "Тодор Гетов", no founding year, no Sofia, the camp dates from the dojo's own post.

**Q54. Кой се обажда след заявка?**
- BG: Кой се обажда на хората, които изпращат формуляра (Сенсей Гетов или друг инструктор), и от кой номер?
- EN: Who calls the people who send the form (Sensei Getov or another instructor), and from which number?
- Why: a nervous parent or adult is calmer if they know who will call. The new form says only "Ще ви се обадим на {телефона}" and shows the dojo phone as the other way in.
- Default now: no name, no deadline (Q34 also open).

**Q55. Сайтът по-рано пишеше "Малки деца"; сега "Деца"**
- BG: По ваше решение видовете тренировки на сайта са "Деца", "Възрастни" (и "Възрастни сутрин") и "Смесена" (неделя). Флаерът на Wix пише "Малки деца". Да остане ли "Деца" навсякъде, включително в описанието на /програма от Wix?
- EN: As you decided, the class kinds on the site are "Деца", "Възрастни" (plus "Възрастни сутрин") and "Смесена" (Sunday). The Wix flyer says "Малки деца". Keep "Деца" everywhere? The Wix meta description of /програма still says "малки деца" and stays verbatim for SEO.
- Why: the meta description is an immutable SEO field.
- Default now: "Деца" in visible text; the meta description unchanged.
