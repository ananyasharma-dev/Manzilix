import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // Tab Switching Logic
  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => {
        p.classList.remove('active');
        p.classList.remove('fade-in');
        void p.offsetWidth;
      });

      tab.classList.add('active');

      const targetId = tab.getAttribute('data-target');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
        targetPane.classList.add('fade-in');
      }
    });
  });

  // Wizard Logic
  const radioCards = document.querySelectorAll('.radio-card');
  const btnNext1 = document.getElementById('btn-next-1');
  
  const interestTags = document.querySelectorAll('.interest-tag');
  const btnAnalyze = document.getElementById('btn-analyze');
  
  const typewriterTarget = document.getElementById('typewriter-target');
  const progressBar = document.getElementById('wizard-progress-bar');
  
  const btnRetake = document.getElementById('btn-retake');

  let selectedAcademic = null;
  let selectedTags = new Set();

  function goToStep(stepNumber) {
    document.querySelectorAll('.wizard-step').forEach(step => step.classList.remove('active-step'));
    const targetStep = document.getElementById(`step-${stepNumber}`);
    if(targetStep) {
      targetStep.classList.add('active-step');
    }
    if(progressBar) {
      progressBar.style.width = `${stepNumber * 25}%`;
    }
  }

  // Step 1: Radio Cards
  if(radioCards.length > 0) {
    radioCards.forEach(card => {
      card.addEventListener('click', () => {
        radioCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedAcademic = card.getAttribute('data-value');
        if(btnNext1) btnNext1.removeAttribute('disabled');
      });
    });
  }

  if(btnNext1) {
    btnNext1.addEventListener('click', () => goToStep(2));
  }

  // Step 2: Interest Tags
  if(interestTags.length > 0) {
    interestTags.forEach(tag => {
      tag.addEventListener('click', () => {
        tag.classList.toggle('selected');
        const tagText = tag.textContent;
        if (tag.classList.contains('selected')) {
          selectedTags.add(tagText);
        } else {
          selectedTags.delete(tagText);
        }
      });
    });
  }

  // Step 3 & 4: Analysis Simulation
  if(btnAnalyze) {
    btnAnalyze.addEventListener('click', () => {
      goToStep(3);
      
      // Typewriter effect
      const text = "Analyzing your academic DNA via Gemini API...";
      if(typewriterTarget) {
        typewriterTarget.textContent = "";
        let i = 0;
        
        function typeWriter() {
          if (i < text.length) {
            typewriterTarget.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 40);
          } else {
            // Wait a bit, then proceed to results
            setTimeout(() => {
              goToStep(4);
            }, 1200);
          }
        }
        
        typeWriter();
      }
    });
  }

  // Step 4: Retake
  if(btnRetake) {
    btnRetake.addEventListener('click', () => {
      selectedAcademic = null;
      selectedTags.clear();
      
      radioCards.forEach(c => c.classList.remove('selected'));
      if(btnNext1) btnNext1.setAttribute('disabled', 'true');
      
      interestTags.forEach(t => t.classList.remove('selected'));
      
      goToStep(1);
    });
  }
  
  // Handle Back Buttons
  document.querySelectorAll('.prev-btn').forEach(btn => {
    if(btn.id !== 'btn-retake') {
      btn.addEventListener('click', (e) => {
        const target = e.target.getAttribute('data-target');
        if(target) goToStep(parseInt(target));
      });
    }
  });

  // --- Admission Tracker Logic ---
  const examBadges = document.querySelectorAll('.exam-badge');
  
  const examData = {
    jee: {
      timeline: [
        { title: 'Registration Deadline', date: 'Passed: March 2, 2024', status: 'completed' },
        { title: 'Admit Card Release', date: 'Expected: March 31, 2024', status: 'active' },
        { title: 'Exam Date', date: 'April 4 - 15, 2024', status: '' },
        { title: 'Results Countdown', date: 'Late April, 2024', status: '' }
      ]
    },
    vit: {
      timeline: [
        { title: 'Application Closes', date: 'Passed: March 30, 2024', status: 'completed' },
        { title: 'Slot Booking', date: 'April 5 - 8, 2024', status: 'active' },
        { title: 'VITEEE Exam', date: 'April 19 - 30, 2024', status: '' },
        { title: 'Counseling Begins', date: 'May 3, 2024', status: '' }
      ]
    },
    bitsat: {
      timeline: [
        { title: 'Session 1 Reg. Closes', date: 'April 11, 2024', status: 'active' },
        { title: 'Session 1 Admit Card', date: 'May 15, 2024', status: '' },
        { title: 'Session 1 Exam', date: 'May 20 - 24, 2024', status: '' },
        { title: 'Session 2 Exam', date: 'June 22 - 26, 2024', status: '' }
      ]
    },
    boards: {
      timeline: [
        { title: 'Practical Exams', date: 'Completed', status: 'completed' },
        { title: 'Theory Exams', date: 'Ongoing / Completed', status: 'completed' },
        { title: 'Evaluation Process', date: 'In Progress', status: 'active' },
        { title: 'Results Declaration', date: 'Mid May, 2024', status: '' }
      ]
    },
    cuet: {
      timeline: [
        { title: 'Registration Deadline', date: 'Passed: March 26, 2024', status: 'completed' },
        { title: 'Correction Window', date: 'March 28 - 29, 2024', status: 'completed' },
        { title: 'City Intimation', date: 'April 30, 2024', status: 'active' },
        { title: 'CUET (UG) Exams', date: 'May 15 - 31, 2024', status: '' }
      ]
    }
  };

  const timelineNodes = document.querySelectorAll('.timeline-node');

  if(examBadges.length > 0) {
    examBadges.forEach(badge => {
      badge.addEventListener('click', () => {
        examBadges.forEach(b => b.classList.remove('active'));
        badge.classList.add('active');
        
        const examId = badge.getAttribute('data-exam');
        const data = examData[examId].timeline;
        
        timelineNodes.forEach((node, idx) => {
          if(data[idx]) {
            node.className = 'timeline-node ' + data[idx].status;
            node.querySelector('h5').textContent = data[idx].title;
            node.querySelector('p').textContent = data[idx].date;
          }
        });
      });
    });
  }

  // Slider Logic
  const slider = document.getElementById('mock-score');
  const scoreVal = document.getElementById('score-val');
  const probVal = document.getElementById('prob-val');
  const matrixTableBody = document.getElementById('matrix-table-body');
  const matrixTabs = document.querySelectorAll('.matrix-tab');
  
  let currentMatrixTab = 'safe';

  function updatePredictor() {
    if(!slider) return;
    const score = parseFloat(slider.value);
    scoreVal.textContent = score.toFixed(1) + '%';
    
    // Simple mock probability calculation
    let prob = Math.min(99, Math.max(10, Math.floor((score - 50) * 1.8)));
    if(score >= 99) prob = 99;
    if(score <= 55) prob = 15;
    
    probVal.textContent = prob + '%';
    
    if(prob > 80) probVal.style.color = '#22c55e'; // green
    else if(prob > 50) probVal.style.color = '#eab308'; // yellow
    else probVal.style.color = '#ef4444'; // red

    renderMatrixTable(score, currentMatrixTab);
  }

  function renderMatrixTable(score, tab) {
    if(!matrixTableBody) return;
    let data = [];
    
    if(tab === 'safe') {
      if(score > 98) data = [{c: 'NIT Trichy', b: 'ECE'}, {c: 'IIIT Hyderabad', b: 'CSAE'}];
      else if(score > 95) data = [{c: 'NIT Warangal', b: 'EEE'}, {c: 'DTU', b: 'Software'}];
      else if(score > 90) data = [{c: 'NIT Kurukshetra', b: 'Civil'}, {c: 'Thapar Institute', b: 'CSE'}];
      else data = [{c: 'Local State Govt College', b: 'IT'}, {c: 'Tier 3 Private', b: 'CSE'}];
    } else if(tab === 'target') {
      if(score > 98) data = [{c: 'IIT Bombay', b: 'Mechanical'}, {c: 'IIT Delhi', b: 'Electrical'}];
      else if(score > 95) data = [{c: 'NIT Trichy', b: 'CSE'}, {c: 'IIIT Allahabad', b: 'IT'}];
      else if(score > 90) data = [{c: 'NIT Surat', b: 'Mechanical'}, {c: 'BIT Mesra', b: 'CSE'}];
      else data = [{c: 'Jaypee Institute', b: 'IT'}, {c: 'Manipal Univ', b: 'CCE'}];
    } else if(tab === 'reach') {
      if(score > 98) data = [{c: 'IIT Bombay', b: 'CSE'}, {c: 'IIT Delhi', b: 'CSE'}];
      else if(score > 95) data = [{c: 'IIT Roorkee', b: 'Civil'}, {c: 'NIT Surathkal', b: 'CSE'}];
      else if(score > 90) data = [{c: 'NIT Warangal', b: 'CSE'}, {c: 'DTU', b: 'CSE'}];
      else data = [{c: 'NIT Patna', b: 'Mechanical'}, {c: 'PEC Chandigarh', b: 'ECE'}];
    }

    matrixTableBody.innerHTML = '';
    data.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><strong>${item.c}</strong></td><td class="branch">${item.b}</td>`;
      matrixTableBody.appendChild(tr);
    });
  }

  if(slider) {
    slider.addEventListener('input', updatePredictor);
  }

  if(matrixTabs.length > 0) {
    matrixTabs.forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        matrixTabs.forEach(t => t.classList.remove('active'));
        tabBtn.classList.add('active');
        currentMatrixTab = tabBtn.getAttribute('data-tab');
        if(slider) updatePredictor();
      });
    });
  }

  // Initialize
  if(slider) updatePredictor();

  // --- Safe Space Logic ---
  const timeSlots = document.querySelectorAll('.slot');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('active'));
      slot.classList.add('active');
    });
  });

  const moodBtns = document.querySelectorAll('.mood-btn');
  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      moodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // --- Parent Portal ROI Logic ---
  const costSlider = document.getElementById('cost-slider');
  const costVal = document.getElementById('cost-val');
  const medianPkg = document.getElementById('median-pkg');
  const roiPerc = document.getElementById('roi-perc');
  const parentForm = document.getElementById('parent-note-form');

  if(costSlider) {
    costSlider.addEventListener('input', () => {
      const cost = parseInt(costSlider.value);
      if(costVal) costVal.textContent = cost + 'L';
      
      // Mock logic: higher cost usually higher package but diminishing ROI
      let pkg = 4 + (cost * 0.4);
      if(medianPkg) medianPkg.textContent = `₹ ${pkg.toFixed(1)}L / yr`;
      
      let roi = ((pkg * 5) - cost) / cost * 100;
      if(roiPerc) {
        roiPerc.textContent = (roi > 0 ? '+' : '') + Math.round(roi) + '%';
        if(roi > 100) { roiPerc.style.color = '#22c55e'; }
        else if(roi > 0) { roiPerc.style.color = '#eab308'; }
        else { roiPerc.style.color = '#ef4444'; }
      }
    });
  }

  if(parentForm) {
    parentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Secure note saved to counselor record.');
      parentForm.reset();
    });
  }

  // --- Chat Crisis Intercept Logic ---
  const chatToggleBtn = document.getElementById('chat-toggle-btn');
  const floatingChat = document.getElementById('floating-chat');
  const chatHeader = document.getElementById('chat-header');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatMessages = document.getElementById('chat-messages');
  const crisisModal = document.getElementById('crisis-modal');

  const crisisKeywords = ['depressed', 'fail', 'hopeless', 'give up', 'suicide'];

  if(chatHeader && floatingChat && chatToggleBtn) {
    chatHeader.addEventListener('click', () => {
      floatingChat.classList.toggle('collapsed');
      chatToggleBtn.textContent = floatingChat.classList.contains('collapsed') ? '+' : '-';
    });
  }

  function handleChatSubmit() {
    if(!chatInput || !chatMessages) return;
    const text = chatInput.value.trim().toLowerCase();
    if(!text) return;
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.textContent = text;
    chatMessages.appendChild(userMsg);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Check for crisis words
    const isCrisis = crisisKeywords.some(kw => text.includes(kw));
    
    if(isCrisis) {
      setTimeout(() => {
        if(crisisModal) crisisModal.classList.add('show');
      }, 500); // trigger immediately
    } else {
      // Normal bot reply
      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'msg bot';
        botMsg.textContent = "I'm here to listen. Tell me more.";
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    }
  }

  if(chatSend) {
    chatSend.addEventListener('click', handleChatSubmit);
  }

  if(chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if(e.key === 'Enter') handleChatSubmit();
    });
  }

});
