/*
  HOW TO EDIT THIS FILE (no coding needed)
  - Each level has: name, intro, sources (the texts students read), questions.
  - Each question has: prompt, options (the answers shown), answer (which option is
    correct, counting from 0: first option = 0, second = 1, and so on), hint
    (shown after a wrong answer) and why (shown after a correct answer).
  - Keep every quote mark " and comma , exactly as in the examples.
  - To add a level or question, copy an existing block and change the text.
*/
window.HUNT = {
  title: "Source Treasure Hunt",
  subtitle: "Read the sources. Answer every question correctly to unlock the next level.",
  levels: [
    {
      name: "Level 1: Who and what?",
      intro: "Start with the basics. Find out where this source comes from.",
      sources: [
        {
          title: "Source A",
          text: "THE HARBOUR GAZETTE\nSaturday 4 May 1893\n\nEDITORIAL\nBy the Editor, Josiah Pell\n\nThe new steam ferry, the Marigold, will carry our workers across the river in eight minutes. Mr. Aldous Crane, owner of the Crane Shipping Company, which built her, has been generous enough to offer the first fortnight of fares at half price. Only the most hardened grumbler could object to such a gift. The old rowing boats, with their idle and quarrelsome ferrymen, must now give way to progress. Every sensible reader will see the benefit and will thank Mr. Crane.\n\nPrinted with the support of the Crane Shipping Company."
        }
      ],
      questions: [
        {
          prompt: "Who wrote Source A?",
          options: ["Aldous Crane", "Josiah Pell", "A ferryman", "The author is not named"],
          answer: 1,
          hint: "Look for the line that starts with “By”.",
          why: "The byline names the editor, Josiah Pell."
        },
        {
          prompt: "What type of source is it?",
          options: ["A news report of facts only", "A private letter", "An editorial (opinion piece)", "An official government record"],
          answer: 2,
          hint: "Check the heading above the author’s name.",
          why: "It is labelled EDITORIAL, so it gives the paper’s opinion."
        },
        {
          prompt: "When was it published?",
          options: ["4 May 1893", "11 May 1893", "4 May 1983", "It has no date"],
          answer: 0,
          hint: "The date sits under the newspaper’s name.",
          why: "The date line reads Saturday 4 May 1893."
        }
      ]
    },
    {
      name: "Level 2: Why and for whom?",
      intro: "Now think about purpose and audience. Same source, deeper questions.",
      sources: [],
      reuse: 0,
      questions: [
        {
          prompt: "What is the main purpose of Source A?",
          options: ["To record the ferry’s timetable", "To persuade readers to welcome the ferry and think well of Mr. Crane", "To warn readers the ferry is unsafe", "To teach readers how steam engines work"],
          answer: 1,
          hint: "Ask what the writer wants the reader to think or do by the end.",
          why: "It ends by telling readers to be thankful, so it aims to persuade."
        },
        {
          prompt: "Who is the intended audience?",
          options: ["Foreign visitors", "Ferrymen who row for a living", "Working people of the town who cross the river", "Future historians"],
          answer: 2,
          hint: "Look at who it says the ferry will carry.",
          why: "It talks about “our workers” and “every sensible reader”, so it is written for local readers."
        },
        {
          prompt: "Which detail best shows the writer wants to persuade rather than just inform?",
          options: ["The ferry is named the Marigold", "The crossing takes eight minutes", "It says every sensible reader will see the benefit", "It gives the date of publication"],
          answer: 2,
          hint: "Which detail tells readers what to think?",
          why: "That sentence pushes readers toward one opinion and suggests that disagreeing is foolish."
        }
      ]
    },
    {
      name: "Level 3: Bias and reliability",
      intro: "Two sources now. Compare them and judge how far each can be trusted.",
      sources: [
        { title: "Source A (again)", ref: 0 },
        {
          title: "Source B",
          text: "LETTER TO THE EDITOR\nSent by Tom Haldane, ferryman\nDated 11 May 1893\n\nSir, I have rowed this river for twenty-two years. Your paper calls us idle. I ask who carried the doctor across on the night of the flood. Mr. Crane’s boat does not run after nine o’clock. The half-price fares last only a fortnight, and after that the fare will be double what we charged. I do not say the ferry is bad. I say the people were not told the whole story."
        }
      ],
      questions: [
        {
          prompt: "Which phrase in Source A is the clearest example of loaded language?",
          options: ["“carry our workers across the river”", "“idle and quarrelsome ferrymen”", "“which built her”", "“Saturday 4 May 1893”"],
          answer: 1,
          hint: "Loaded words carry a judgement, not just a fact.",
          why: "“Idle and quarrelsome” insults the ferrymen without offering evidence."
        },
        {
          prompt: "What detail in Source A gives a reason to doubt its neutrality?",
          options: ["It was printed on a Saturday", "It was printed with support from the company that built the ferry", "It is written by an editor", "It mentions the price of fares"],
          answer: 1,
          hint: "Read the last line of the source.",
          why: "The paper was supported by Crane’s company, so it may favour him."
        },
        {
          prompt: "Why should we also be careful with Source B?",
          options: ["Letters can never be used as sources", "The writer’s job is threatened by the ferry, so he has a personal stake", "It is dated after Source A", "It is too short"],
          answer: 1,
          hint: "Ask what Tom Haldane has to lose.",
          why: "As a rower he may lose work to the ferry, so he is not neutral either."
        },
        {
          prompt: "What is the best way to move forward?",
          options: ["Trust Source A because it was published", "Trust Source B because it names a real person", "Treat both as biased, then check other evidence such as ferry timetables and fare records", "Ignore both sources"],
          answer: 2,
          hint: "A good historian does not rely on one side.",
          why: "Both sources have a stake, so corroborating evidence is needed."
        }
      ]
    }
  ]
};
