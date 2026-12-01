/*
  HOW TO EDIT THIS FILE (no coding needed)
  - Each level has: name, intro, sources (the texts students read), questions.
  - Each question has: prompt, options (the answers shown), answer (which option is
    correct, counting from 0: first option = 0, second = 1, and so on), hint
    (shown after a wrong answer) and why (shown after a correct answer).
  - Keep every quote mark " and comma , exactly as in the examples.
  - Do not type a straight double quote inside the text; use curly quotes instead.
  - Type \n for a new line, and \n\n for a blank line.
*/
window.HUNT = {
  title: "Source Treasure Hunt",
  subtitle: "Read the source. Answer every question correctly to unlock the next level.",
  levels: [
    {
      name: "Level 1: Who and what?",
      intro: "Start with the basics. Find out where this source comes from.",
      sources: [
        {
          title: "Source A",
          text: "Wilhelm II, Speech at the Outbreak of War (August 6, 1914)\n\nTo the German people! Since the founding of the Reich, it has been my fervent desire and that of my ancestors for 43 years to preserve peace in the world and to promote our powerful development in peace. But our enemies envy the success of our work. We have endured all open and secret hostility from East and West, from across the sea, in the awareness of our responsibility and strength. But now they want to humiliate us. They demand that we stand by with folded arms and watch our enemies prepare for a treacherous attack. They will not tolerate our standing in resolute loyalty to our ally, who is fighting for its status as a great power and whose humiliation would also mean the loss of our own authority and honor. The sword must now decide. In the midst of peace, the enemy attacks us. Therefore, to arms! Any wavering, any hesitation would be treason against the fatherland. The very existence of our empire, which our fathers re-established, is at stake. The very existence of German power and the German spirit is at stake. We will defend ourselves to the last breath of man and horse. And we will prevail in this struggle, even against a world of enemies. Germany has never been defeated when it was united. Forward with God, who will be with us as he was with our fathers!\n\nSource: Wilhelm II, Aufruf des Kaisers an das deutsche Volk, August 6, 1914. Recording date: January 10, 1918. Stiftung Deutsches Rundfunkarchiv"
        }
      ],
      questions: [
        {
          prompt: "Who is the speaker in Source A?",
          options: ["Wilhelm II", "A German soldier", "A British politician", "A newspaper journalist"],
          answer: 0,
          hint: "Check the title at the top of the source.",
          why: "The title names Wilhelm II as the speaker."
        },
        {
          prompt: "What type of source is it?",
          options: ["A private diary entry", "A public speech to the people", "A newspaper report written by a journalist", "A peace treaty"],
          answer: 1,
          hint: "Look at the title, and at who the opening line is addressed to.",
          why: "It is a speech, and it begins by speaking directly to the German people."
        },
        {
          prompt: "On what date does the source say the speech was given?",
          options: ["6 August 1914", "10 January 1918", "August 1871", "6 August 1944"],
          answer: 0,
          hint: "The date in the title is the date of the speech.",
          why: "The title gives August 6, 1914."
        },
        {
          prompt: "The last lines say “Recording date: January 10, 1918”. What does this tell us?",
          options: ["The speech was written in 1918", "The recording we have was made over three years after the speech", "The war ended in January 1918", "Wilhelm II was born in 1918"],
          answer: 1,
          hint: "Compare the two dates in the source.",
          why: "The recording is dated 1918 and the speech 1914, so the recording was made later. That matters when we judge how reliable it is."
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
          prompt: "What is the main purpose of the speech?",
          options: ["To explain Germany’s trade rules to other countries", "To ask the enemy for peace talks", "To rally the German people to support the war and fight", "To apologise for starting a war"],
          answer: 2,
          hint: "Think about what the speaker wants people to do after hearing it.",
          why: "He calls the people to arms and says hesitation is treason, so he wants them to fight."
        },
        {
          prompt: "Who is the speech aimed at?",
          options: ["Foreign diplomats only", "The German people", "Only army officers", "The speaker’s enemies"],
          answer: 1,
          hint: "Read the very first line.",
          why: "It opens with “To the German people!”"
        },
        {
          prompt: "Which sentence tries to stop people from doubting or holding back?",
          options: ["“The sword must now decide.”", "“Germany has never been defeated when it was united.”", "“We will defend ourselves to the last breath of man and horse.”", "“Any wavering, any hesitation would be treason against the fatherland.”"],
          answer: 3,
          hint: "Which sentence says what hesitating would mean?",
          why: "It calls hesitation treason, which pressures people to go along."
        },
        {
          prompt: "Which kind of appeal does the speech use to persuade people?",
          options: ["Humour", "Scientific evidence", "Offers of money", "Religion and loyalty to ancestors"],
          answer: 3,
          hint: "Look at the last sentence, and at the mentions of “fathers” and “ancestors”.",
          why: "It ends with “Forward with God” and keeps pointing to ancestors, appealing to faith and tradition."
        }
      ]
    },
    {
      name: "Level 3: Bias and reliability",
      intro: "Judge how far this source can be trusted, and what it is useful for.",
      sources: [
        { title: "Source A (again)", ref: 0 }
      ],
      questions: [
        {
          prompt: "Which phrase shows the speaker presenting Germany as a victim and blaming others?",
          options: ["“our enemies envy the success of our work”", "“Forward with God”", "“the founding of the Reich”", "“Recording date”"],
          answer: 0,
          hint: "Look for a phrase that says what other countries feel or want, without proof.",
          why: "It says the enemies are jealous, which blames others and makes Germany look innocent."
        },
        {
          prompt: "The speech says “In the midst of peace, the enemy attacks us.” What evidence does it give for this?",
          options: ["Dates and documents", "Witness statements", "None, it simply states it", "A map of the attack"],
          answer: 2,
          hint: "Reread the sentences around it. Do you see any proof?",
          why: "The claim is stated as fact with nothing to back it up."
        },
        {
          prompt: "Why might the speaker not be neutral?",
          options: ["He is too old to remember events", "Speeches are always false", "He leads the country and needs people to back the war, so he wants Germany to look innocent", "He is speaking in German"],
          answer: 2,
          hint: "Think about what he wants the audience to do, and who he is. He talks about “my ancestors” and “our empire”.",
          why: "As the ruler asking people to fight, he has strong reasons to blame others."
        },
        {
          prompt: "How should the 1918 recording date affect how we use the recording?",
          options: ["It proves the speech was made up", "We should check how and why it was recorded, and not assume it is a live 1914 event", "It means the words must be exactly the same as in 1914", "It does not matter at all"],
          answer: 1,
          hint: "Ask what could have changed between 1914 and 1918.",
          why: "A recording made years later may be a re-reading, so check how it was made before treating it as the 1914 moment."
        },
        {
          prompt: "What is the best way to use this source?",
          options: ["As a neutral account of how the war began", "As evidence of how the German leader wanted the war to be seen, checked against other sources", "As the full truth, because an emperor said it", "Not at all, because it is propaganda"],
          answer: 1,
          hint: "A source can be biased and still be useful for some questions.",
          why: "It shows the message the leadership gave its people, but it cannot tell us alone why the war began."
        }
      ]
    }
  ]
};
