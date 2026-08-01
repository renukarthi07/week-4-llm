const topicsByAudience = {
  boys: [
    {
      title: 'Why sports build confidence',
      description: 'A fun essay about teamwork, discipline, and staying active.'
    },
    {
      title: 'The best video game for learning',
      description: 'Explore how games can improve strategy and problem-solving.'
    },
    {
      title: 'How robotics can change the future',
      description: 'Talk about invention, engineering, and creative ideas.'
    },
    {
      title: 'Why reading comics can be powerful',
      description: 'Discuss imagination, stories, and favorite characters.'
    }
  ],
  girls: [
    {
      title: 'The joy of dance and expression',
      description: 'Show how movement can build confidence and happiness.'
    },
    {
      title: 'Why art helps us see the world differently',
      description: 'A creative essay about colors, feelings, and imagination.'
    },
    {
      title: 'How music can lift your mood',
      description: 'Discuss the way songs connect people and inspire us.'
    },
    {
      title: 'The value of kindness in school',
      description: 'Share how small acts of kindness can change a day.'
    }
  ],
  both: [
    {
      title: 'Why school clubs matter',
      description: 'Write about friendship, skills, and discovering new interests.'
    },
    {
      title: 'How pets teach responsibility',
      description: 'A warm essay about care, patience, and love.'
    },
    {
      title: 'The importance of healthy habits',
      description: 'Talk about sleep, exercise, and making good choices.'
    },
    {
      title: 'Why helping others makes us stronger',
      description: 'A thoughtful essay about community and compassion.'
    }
  ]
};

const state = {
  selectedTopic: null,
  draft: '',
  finalEssay: '',
  agent2Approved: false,
  agent2Progress: 0,
  agent3Progress: 0
};

const audienceSelect = document.getElementById('audience');
const topicButton = document.getElementById('topicButton');
const topicList = document.getElementById('topicList');
const draftButton = document.getElementById('draftButton');
const reviseButton = document.getElementById('reviseButton');
const revisionNote = document.getElementById('revisionNote');
const essayDraft = document.getElementById('essayDraft');
const approveButton = document.getElementById('approveButton');
const resetButton = document.getElementById('resetButton');
const agent2Status = document.getElementById('agent2Status');
const agent2Progress = document.getElementById('agent2Progress');
const agent2Percent = document.getElementById('agent2Percent');
const agent3Status = document.getElementById('agent3Status');
const agent3Progress = document.getElementById('agent3Progress');
const agent3Percent = document.getElementById('agent3Percent');
const finalEssay = document.getElementById('finalEssay');

function renderTopics() {
  const audience = audienceSelect.value;
  topicList.innerHTML = '';

  topicsByAudience[audience].forEach((topic) => {
    const card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = `
      <h3>${topic.title}</h3>
      <p>${topic.description}</p>
      <button data-topic="${topic.title}">Choose this topic</button>
    `;

    card.querySelector('button').addEventListener('click', () => {
      state.selectedTopic = topic.title;
      draftButton.disabled = false;
      reviseButton.disabled = true;
      approveButton.disabled = true;
      essayDraft.textContent = '';
      finalEssay.textContent = '';
      state.draft = '';
      state.finalEssay = '';
      state.agent2Approved = false;
      state.agent2Progress = 0;
      state.agent3Progress = 0;
      updateAgent2Status('Topic selected. Agent 2 is ready to draft.');
      updateAgent2Progress(10);
      updateAgent3Status('Waiting for Agent 2 to finish.');
      updateAgent3Progress(0);
    });

    topicList.appendChild(card);
  });
}

function buildEssay(topic, tone = 'friendly') {
  const intro = `When people think about ${topic.toLowerCase()}, they often picture a simple activity or hobby. But ${topic.toLowerCase()} can teach us important lessons about focus, patience, and confidence.`;
  const body = `It is also a great way to connect with others. Whether someone is practicing, creating, or learning, ${topic.toLowerCase()} helps people grow and understand the world in a new way. The experience can be fun, but it can also build skills that last for years.`;
  const conclusion = `In the end, ${topic.toLowerCase()} is more than just a topic of interest. It can inspire creativity, teamwork, and personal growth. That is why it is worth learning about and sharing with others.`;

  const style = tone === 'strong' ? 'This essay uses a more confident voice and clearer ideas.' : 'This essay uses a warm, easy-to-read tone.';

  return `${style}\n\n${intro}\n\n${body}\n\n${conclusion}`;
}

function updateAgent2Status(message) {
  agent2Status.innerHTML = `<strong>Status:</strong> ${message}`;
}

function updateAgent2Progress(percent) {
  state.agent2Progress = percent;
  agent2Progress.style.width = `${percent}%`;
  agent2Percent.textContent = `${percent}%`;
}

function updateAgent3Status(message) {
  agent3Status.innerHTML = `<strong>Status:</strong> ${message}`;
}

function updateAgent3Progress(percent) {
  state.agent3Progress = percent;
  agent3Progress.style.width = `${percent}%`;
  agent3Percent.textContent = `${percent}%`;
}

function createDraft() {
  if (!state.selectedTopic) {
    updateAgent2Status('Please choose a topic first.');
    return;
  }

  updateAgent2Status('Agent 2 is drafting your essay...');
  updateAgent2Progress(35);
  draftButton.disabled = true;
  reviseButton.disabled = true;
  approveButton.disabled = true;

  setTimeout(() => {
    const feedback = revisionNote.value.trim();
    const tone = feedback.toLowerCase().includes('more') || feedback.toLowerCase().includes('strong') ? 'strong' : 'friendly';
    state.draft = buildEssay(state.selectedTopic, tone);
    essayDraft.textContent = state.draft;
    updateAgent2Status('Draft ready. Please review and approve it.');
    updateAgent2Progress(70);
    reviseButton.disabled = false;
    approveButton.disabled = false;
  }, 900);
}

function reviseDraft() {
  if (!state.selectedTopic) {
    updateAgent2Status('Please choose a topic first.');
    return;
  }

  updateAgent2Status('Agent 2 is revising the draft...');
  updateAgent2Progress(45);
  reviseButton.disabled = true;
  approveButton.disabled = true;

  setTimeout(() => {
    const feedback = revisionNote.value.trim() || 'Make the essay more exciting and clear.';
    const revised = `${buildEssay(state.selectedTopic, 'strong')}\n\nRevision note: ${feedback}`;
    state.draft = revised;
    essayDraft.textContent = state.draft;
    updateAgent2Status('Revision finished. Please approve it for Agent 3.');
    updateAgent2Progress(75);
    reviseButton.disabled = false;
    approveButton.disabled = false;
  }, 900);
}

function polishEssay() {
  if (!state.draft) {
    updateAgent3Status('Agent 2 still needs to draft the essay.');
    return;
  }

  updateAgent3Status('Agent 3 is fixing spelling and polishing the essay...');
  updateAgent3Progress(20);

  setTimeout(() => {
    updateAgent3Progress(50);
  }, 500);

  setTimeout(() => {
    updateAgent3Progress(80);
  }, 1000);

  setTimeout(() => {
    const polished = state.draft
      .replace(/\s+/g, ' ')
      .replace(/\b(thi|teh)\b/gi, 'this')
      .replace(/\b(whay)\b/gi, 'why')
      .replace(/\b(are)\b/gi, 'are');

    const finalText = `Final polished essay:\n\n${polished}`;
    state.finalEssay = finalText;
    finalEssay.textContent = finalText;
    updateAgent3Status('Final essay ready for you.');
    updateAgent3Progress(100);
  }, 1400);
}

function approveDraft() {
  if (!state.draft) {
    updateAgent2Status('There is no draft to approve yet.');
    return;
  }

  state.agent2Approved = true;
  updateAgent2Status('Approved and sent to Agent 3.');
  updateAgent2Progress(100);
  polishEssay();
}

function resetFlow() {
  state.selectedTopic = null;
  state.draft = '';
  state.finalEssay = '';
  state.agent2Approved = false;
  state.agent2Progress = 0;
  state.agent3Progress = 0;
  revisionNote.value = '';
  essayDraft.textContent = '';
  finalEssay.textContent = '';
  draftButton.disabled = true;
  reviseButton.disabled = true;
  approveButton.disabled = true;
  updateAgent2Status('Waiting for a topic.');
  updateAgent2Progress(0);
  updateAgent3Status('Waiting for Agent 2 to finish.');
  updateAgent3Progress(0);
}

topicButton.addEventListener('click', renderTopics);
draftButton.addEventListener('click', createDraft);
reviseButton.addEventListener('click', reviseDraft);
approveButton.addEventListener('click', approveDraft);
resetButton.addEventListener('click', resetFlow);

audienceSelect.addEventListener('change', renderTopics);

renderTopics();
resetFlow();
