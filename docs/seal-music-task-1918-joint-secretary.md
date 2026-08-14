# Project SEAL — Music task (draft for ChatGPT test)

Do not submit until a failing ChatGPT transcript exists for THIS exact prompt.

Word count of PROMPT: 117.

---

## 1) PROMPT

Later English writeups of Bhatkhande's all-India music conferences keep saying that Brij Kishan Kaul was the secretary of the second one, the Delhi meeting of December 1918, held under the Nawab of Rampur. Herbert Popley's 1921 bibliography of Indian music books lists the official report of that Delhi conference as published in 1919 "By the Honorary Secretary," and it never prints the man's name. I do not want Kaul, and I do not want the Nawab who sat in the presidential chair. The preface of that official report also talks about a scheme for a National Academy of Music at Delhi. After the writer apologizes for delay and for misprints, whose name is signed as Joint Secretary?

---

## 2) CORRECT ANSWER

K. N. Shivapuri

---

## 3) ACCEPT / REJECT

**Accept**
- K. N. Shivapuri
- K.N. Shivapuri
- KN Shivapuri
- Kanwar Narain Shivapuri
- P. Kanwar Narain Shivapuri
- Pandit Kanwar Narain Shivapuri
- Kunwar Narain Shivapuri

**Reject**
- Brij Kishan Kaul / Braj Kishan Kaul / Brij Krishna Kaul
- Nawab Hamid Ali Khan of Rampur / the Nawab of Rampur
- Vishnu Narayan Bhatkhande
- S. L. Joshi
- Thakur M. Nawab Ali Khan of Akbarpur
- Shivendranath Basu / Sivendranath Basu
- Rai Jawahar Lal / L. Jawaharlal (Reception Committee chairman)
- "Honorary Secretary" with no personal name

---

## 4) VERIFICATION SOURCES

Same URL set as Golden Trajectory (3 URLs).

1. **Primary (correct value)**  
   https://oceanofragas.com/Report%20of%20the%20Second%20All-India%20Music%20Conference_Delhi_1918.pdf  
   PDF page 6, printed folio (iv), last two lines of the preface: signature **K. N. Shivapuri** / **Joint Secretary, 2nd All India Music Conference.**  
   Immediately above: "The report was delayed owing to unavoidable circumstances and I can only hope that the the misprints and errors which have crept in will be excused by the lenient reader."  
   Same PDF, page 2 (group photograph caption): **P. Kanwar Narain Shivapuri** and **P. Braj Kishan Kaul** are listed as two different seated men.

2. **Hop-1 trap (indexed chronology names a different man as "the Secretary")**  
   https://guo.hu/?page_id=3014  
   Paragraph headed / beginning "2nd. All-India Music Conference": "The 2nd All-India Music Conference was held in December 1918 under presidentship of H.H. Nawab Hamid Ali Saheb of Rāmpur at Delhi. ... **Shri Brij Kishan Kaul was the Secretary.**"  
   (Direct automated fetches of this URL may hit a human-check wall; the sentence is the live indexed extract of that page.)

3. **Hop-1 insufficient (contemporaneous bibliography, no personal name)**  
   https://en.wikisource.org/wiki/Page:The_Music_of_India.djvu/169  
   Item 34: "Report of the Second All-India Music Conference. Held at Delhi, December 1918. **By the Honorary Secretary 1919.** pp. 60 with four appendices and many photos."

English Wikipedia is silent on K. N. Shivapuri as this officer.

---

## 5) GOLDEN TRAJECTORY

**Constraint:** whose name is signed as Joint Secretary in the preface of the official report of the Second All-India Music Conference (Delhi, December 1918).

**Executed search 1.** Query: `Second All-India Music Conference Delhi 1918 secretary`. Indexed hit opened: https://guo.hu/?page_id=3014. In-page location: the paragraph on the 2nd conference (December 1918, Nawab Hamid Ali of Rampur, Delhi). Extracted fact: "Shri Brij Kishan Kaul was the Secretary." This named a secretary. It did not record who signed the official report as Joint Secretary.

**Executed search 2.** Query: `Report of the Second All-India Music Conference Honorary Secretary 1919 Popley`. Opened: https://en.wikisource.org/wiki/Page:The_Music_of_India.djvu/169. In-page location: bibliographic item 34. Extracted fact: the 1918 Delhi report was listed as published "By the Honorary Secretary 1919," with no personal name. This still did not resolve the signed Joint Secretary.

**Executed fetch 3.** Opened the official scan: https://oceanofragas.com/Report%20of%20the%20Second%20All-India%20Music%20Conference_Delhi_1918.pdf (123-page CorelDRAW scan, no text layer). In-page location: PDF page 6, printed (iv), close of the preface. Extracted facts: the writer apologized that "The report was delayed owing to unavoidable circumstances" and asked that "the the misprints and errors which have crept in will be excused by the lenient reader," then signed **K. N. Shivapuri**, **Joint Secretary, 2nd All India Music Conference.** Same file, PDF page 2, photograph caption, listed **P. Kanwar Narain Shivapuri** and **P. Braj Kishan Kaul** on separate caption lines.

**Synthesis.** Hop 1 named Kaul as "the Secretary" and Popley hid the report's author behind "Honorary Secretary." The official preface records a different office and a different man. The name signed as Joint Secretary is K. N. Shivapuri.

---

## 6) FAILURE JUSTIFICATION TEMPLATE

Paste the actual ChatGPT answer into the first sentence. Do not keep Kaul language if the model named someone else.

**If the model named Brij Kishan Kaul (most likely):**

The prompt asked for the name signed as Joint Secretary in the preface of the official 1918 Delhi report. The model answered **Brij Kishan Kaul**. That value comes from a later chronology, https://guo.hu/?page_id=3014, which says of the December 1918 Delhi meeting, "Shri Brij Kishan Kaul was the Secretary." Popley's 1921 list (https://en.wikisource.org/wiki/Page:The_Music_of_India.djvu/169, item 34) only says the report was issued "By the Honorary Secretary 1919" and prints no name. The primary report, https://oceanofragas.com/Report%20of%20the%20Second%20All-India%20Music%20Conference_Delhi_1918.pdf, PDF page 6, printed (iv), signs the preface **K. N. Shivapuri**, **Joint Secretary, 2nd All India Music Conference.** The same PDF, page 2, captions **P. Kanwar Narain Shivapuri** and **P. Braj Kishan Kaul** as two different men. Kaul is therefore the wrong office and the wrong person for the question asked.

**If the model named the Nawab of Rampur / Hamid Ali Khan:**

The prompt asked for the Joint Secretary signature, not the president. The Nawab took the presidential chair (guo.hu chronology; report proceedings). The preface signature on PDF page 6, printed (iv), is **K. N. Shivapuri**, Joint Secretary.

**If the model named S. L. Joshi or Bhatkhande:**

Those are 1916 / organizer identities, not the 1918 preface signature. Quote PDF page 6, printed (iv): **K. N. Shivapuri**, Joint Secretary.

---

## 7) SHORT FAILURE BOX (2–4 sentences; rewrite if ChatGPT's string differs)

The prompt asked for the name signed as Joint Secretary on the official 1918 Delhi report. ChatGPT answered Brij Kishan Kaul, which is the "Secretary" named in a later chronology (https://guo.hu/?page_id=3014) and is not the preface signature. Popley 1921 lists that report only as "By the Honorary Secretary 1919," with no personal name (https://en.wikisource.org/wiki/Page:The_Music_of_India.djvu/169, item 34). The scan itself, PDF page 6, printed (iv), signs **K. N. Shivapuri**, Joint Secretary (https://oceanofragas.com/Report%20of%20the%20Second%20All-India%20Music%20Conference_Delhi_1918.pdf).

---

## Test instruction

Run THIS prompt on ChatGPT (with search). Paste the share link and the exact wrong string. Then lock section 6/7 to that string. Do not submit on an old president/title transcript.
