import type { Faq } from "@/lib/types";

/** Initial questions, used until the first change in Admin > FAQs. */
const list: [string, string][] = [
  ["What is LearnWithJay?", "LearnWithJay is a learning site for Data Analytics, Excel, SQL, Python, Power BI and AI. It brings together video tutorials, free resources, practice exercises, courses, interview preparation and 1-on-1 guidance."],
  ["Who is it for?", "Students, freshers and working professionals who want practical data skills, whether they are starting out or preparing to switch roles."],
  ["I have never written code. Can I start here?", "Yes. Content is marked Beginner, Intermediate or Advanced. Start with the Beginner items under Learn or Practice and move up as you get comfortable."],
  ["Which subject should I learn first?", "If you want to become a data analyst, a common order is Excel, then SQL, then Power BI, then Python. The Learn page shows a path for each subject. You can also book a 1-on-1 session to plan your own path."],
  ["What is free and what is paid?", "You can watch the videos, use the Free Resources, practise exercises and read the interview questions without paying. Courses and 1-on-1 sessions are separate. Each course page shows its fee or asks you to contact us."],
  ["How do I enrol in a course?", "Open the course under Courses and choose “Enroll / request enrollment”. Fill in the form, or follow the enrolment link if the course has one."],
  ["Where can I see what a course covers?", "Each course page lists what you will learn, the curriculum module by module, the practical assignments and the projects, along with the duration and format."],
  ["Do I need to create an account?", "No. You can browse, download and practise without signing up. Student accounts are not available yet."],
  ["Do I need to install any software to practise?", "Not for SQL and Python. Your code runs inside your web browser. For Excel and Power BI exercises you download the practice file and work in Excel or Power BI Desktop, which runs on Windows."],
  ["How do I practise a particular topic?", "On the Practice page, type a topic such as window functions, subquery or Python programming, or pick one from the list. You get a set of 50 questions, easiest first, and a new mix each time you ask again."],
  ["How are my practice answers checked?", "Press “Check answer”. SQL results are compared with the expected result and Python code is run against tests. In Excel topic sets you type the value your formula gives."],
  ["How does the evaluation work?", "In a topic set, press “Finish and evaluate” to see your score, results by difficulty level and the questions to revisit. A question does not count towards the score if you open its solution before answering it correctly."],
  ["Is my practice progress saved?", "It is saved in your browser on the device you are using. It will not appear on another device, and clearing your browser data removes it."],
  ["Why does Python take a while the first time?", "The first run downloads the Python engine into your browser, so it needs an internet connection and can take some time. A slow connection makes it longer."],
  ["Can I use the site on my phone?", "Yes, the pages work on a phone. For writing code and working with Excel or Power BI, a laptop or desktop is much more comfortable."],
  ["Where do the free resources come from?", "Many are openly licensed material or links to well-known free guides made by other authors. Check the licence and credit given with each one before reusing it."],
  ["How can I prepare for interviews?", "Open Interview Prep for questions with answers by subject, including scenario questions. The Job-Ready page describes programs that cover projects, portfolio work and mock interviews."],
  ["What can I discuss in a 1-on-1 session?", "Career guidance, a mock interview, doubt clearing, or a review of your projects and portfolio."],
  ["How do I book a 1-on-1 session?", "Go to the 1-on-1 page and send the request form with your topic. Session duration and pricing are shared with you after your request."],
  ["How do I ask a question that is not listed here?", "Use the Contact page to send your question."],
];

export const faqs: Faq[] = list.map(([question, answer], i) => ({ id: `f${i + 1}`, question, answer }));
