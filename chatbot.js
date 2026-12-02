// Port of src/app/components/ChatbotWidget.tsx — full step-based chatbot state machine.
(function () {
  const ORDER_IDS = ['ORD-2024-1001', 'ORD-2024-0987', 'ORD-2024-0952', 'ORD-2024-0931', 'ORD-2024-0898'];

  const ORDER_DETAIL = {
    sapOrderNo: '0671923986',
    partNumber: 'AM60151',
    partDescription: 'Ultra Premium PPF -XUV700',
    orderType: 'YACB',
    orderQty: 1,
    confirmedQty: 0,
    deliveryQty: '-',
    deliveryNo: '-',
    deliveryDate: '-',
    transporter: '-',
    plant: 'A041',
  };

  const MATERIAL_ID = '2303BN9000110';
  const MATERIAL_LOCATIONS = [
    { name: 'A041 - Jaipur', code: 'A041' },
    { name: 'A045 - Kanhe2 Pune', code: 'A045' },
    { name: 'AOID - CFA Indore', code: 'AOID' },
  ];

  const CLAIM_REPORT = {
    period: '2024-02-01 to 2024-03-31',
    claimNo: 'CLM-2024-001',
    claimDate: '2024-03-05',
    claimType: 'Damage',
    status: 'Pending',
    amount: '₹5,000',
  };

  const CLAIM_DOCUMENTS = ['Damage Certificate', 'Letter of Subrogation', 'Monetary Notice', 'Driver Statement', 'New Invoice Copy'];

  const TIME_SLOTS = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM'];

  const MENU_OPTIONS = [
    { label: 'Order Tracking', icon: 'package', step: { kind: 'order-list', intent: 'actions' } },
    { label: 'Part Availability', icon: 'boxes', step: { kind: 'part-availability' } },
    { label: 'Claim Details', icon: 'shield-alert', step: { kind: 'order-list', intent: 'claim' } },
    { label: 'Call Centre', icon: 'phone-call', step: { kind: 'call-centre' } },
  ];

  const ORDER_ACTIONS = [
    { label: 'Get Order Details', step: (orderId) => ({ kind: 'order-details', orderId }) },
    { label: 'Get POD Details', step: (orderId) => ({ kind: 'pod-details', orderId }) },
    { label: 'Get Material Status', step: (orderId) => ({ kind: 'material-status', orderId }) },
    { label: 'Get Claim Details', step: (orderId) => ({ kind: 'claim-report', orderId }) },
  ];

  function tagFor(step) {
    switch (step.kind) {
      case 'menu': return null;
      case 'order-list': return step.intent === 'claim' ? 'Claim Details' : 'Order Tracking';
      case 'order-actions':
      case 'order-details':
      case 'material-status':
      case 'pod-details':
        return 'Order Tracking';
      case 'claim-report': return 'Claim Report';
      case 'part-availability': return 'Part Availability';
      case 'call-centre':
      case 'call-confirmed':
        return 'Call Centre';
      default: return null;
    }
  }

  const state = {
    open: false,
    maximized: false,
    turns: [{ id: 0, tag: null, step: { kind: 'menu' } }],
    feedback: {},
    claimForms: {},
    nextId: 1,
  };

  function go(step) {
    const id = state.nextId++;
    state.turns.push({ id, tag: tagFor(step), step });
    render();
    scrollToBottom();
  }

  function reset() {
    state.nextId = 1;
    state.turns = [{ id: 0, tag: null, step: { kind: 'menu' } }];
    state.feedback = {};
    state.claimForms = {};
    render();
  }

  function setVote(id, vote) {
    state.feedback[id] = state.feedback[id] === vote ? undefined : vote;
    render();
  }

  function scrollToBottom() {
    const el = document.getElementById('chatbot-transcript');
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }

  /* ---------- step renderers ---------- */

  function menuStepMarkup(maximized) {
    const cols = maximized ? 'grid-cols-4' : 'grid-cols-2';
    return `
      <div>
        <p class="text-[13px] font-semibold text-slate-700 dark:text-white leading-relaxed mb-3">
          Hello! How can I help you today? Please select an option from the menu below.
        </p>
        <div class="grid gap-2.5 ${cols}">
          ${MENU_OPTIONS.map((opt, i) => `
            <button data-go-step="${encodeURIComponent(JSON.stringify(opt.step))}" class="group relative flex flex-row items-center gap-2.5 px-3 py-3 rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.04] hover:border-[#e31837]/60 dark:hover:border-[#e31837]/30 hover:bg-white dark:hover:bg-white/[0.08] hover:shadow-[0_10px_24px_-8px_rgba(227,24,55,0.35)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.97] active:translate-y-0 transition-all duration-200 ease-out text-left overflow-hidden">
              <span class="w-10 h-10 rounded-xl bg-[#e31837]/10 dark:bg-[#e31837]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e31837] group-hover:scale-110 group-hover:rotate-6 transition-all duration-200 ease-out">
                <i data-lucide="${opt.icon}" class="w-[18px] h-[18px] text-[#e31837] group-hover:text-white transition-colors duration-200"></i>
              </span>
              <div class="min-w-0 flex-1 pr-4">
                <p class="text-[12px] font-normal text-slate-800 dark:text-white leading-tight truncate group-hover:text-[#e31837] dark:group-hover:text-white transition-colors duration-200">${opt.label}</p>
              </div>
              <i data-lucide="chevron-right" class="absolute top-1/2 -translate-y-1/2 right-3 w-3.5 h-3.5 text-slate-300 dark:text-white/30 opacity-0 group-hover:opacity-100 group-hover:text-[#e31837] group-hover:translate-x-0.5 transition-all duration-200"></i>
            </button>`).join('')}
        </div>
      </div>`;
  }

  function orderListStepMarkup(step, maximized) {
    const wrap = maximized ? 'grid grid-cols-5 gap-2' : 'space-y-1.5';
    return `
      <div>
        <p class="text-[13px] font-semibold text-slate-700 dark:text-[#fff] leading-relaxed mb-3">
          Here are the recent 5 orders for tracking. Click on any order to view details.
        </p>
        <div class="${wrap}">
          ${ORDER_IDS.map((id, i) => {
            const nextStep = step.intent === 'claim' ? { kind: 'claim-report', orderId: id } : { kind: 'order-actions', orderId: id };
            const rowCls = i === 0
              ? 'bg-[#e31837]/10 dark:bg-[#e31837]/15 border-[#e31837]/30'
              : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/10 hover:border-[#e31837]/30 hover:bg-white dark:hover:bg-white/[0.08]';
            const badgeCls = i === 0 ? 'bg-[#e31837] text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-white';
            return `
              <button data-go-step="${encodeURIComponent(JSON.stringify(nextStep))}" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition-all ${rowCls}">
                <span class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0 ${badgeCls}">${i + 1}</span>
                <span class="text-[12px] font-normal text-slate-800 dark:text-white">${id}</span>
                <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400 dark:text-white ml-auto flex-shrink-0"></i>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  }

  function orderActionsStepMarkup(step, maximized) {
    const cols = maximized ? 'grid-cols-4' : 'grid-cols-2';
    return `
      <div>
        <p class="text-[13px] font-bold text-slate-900 dark:text-white mb-0.5">What would you like to do?</p>
        <p class="text-[11px] font-normal text-rose-600 dark:text-rose-400 mb-3">${step.orderId}</p>
        <div class="grid gap-2 ${cols}">
          ${ORDER_ACTIONS.map((a) => `
            <button data-go-step="${encodeURIComponent(JSON.stringify(a.step(step.orderId)))}" class="px-2.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] hover:border-[#e31837]/40 hover:bg-white dark:hover:bg-white/[0.08] text-[11px] font-medium text-slate-700 dark:text-white/80 transition-all text-center">
              ${a.label}
            </button>`).join('')}
        </div>
      </div>`;
  }

  function detailRow(label, value) {
    return `
      <div class="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/10 last:border-0">
        <span class="text-[11px] font-semibold text-[#231f20] dark:text-white">${label}</span>
        <span class="text-[11px] font-normal text-slate-800 dark:text-white/90">${value}</span>
      </div>`;
  }

  function orderDetailsStepMarkup(step, maximized) {
    const d = ORDER_DETAIL;
    const rows = [
      ['SAP Order No', d.sapOrderNo], ['Part Number', d.partNumber], ['Part Number Description', d.partDescription],
      ['Order Type', d.orderType], ['Order Qty', d.orderQty], ['Confirmed Qty', d.confirmedQty],
      ['Delivery Quantity', d.deliveryQty], ['Delivery No', d.deliveryNo], ['Delivery Date', d.deliveryDate],
      ['Transporter', d.transporter], ['Plant', d.plant],
    ];
    return `
      <div>
        <div class="flex items-center gap-2 mb-1">
          <i data-lucide="file-text" class="w-3.5 h-3.5 text-[#e31837]"></i>
          <p class="text-[13px] font-semibold text-slate-900 dark:text-white">Order Details - <span class="font-normal text-rose-600 dark:text-rose-400">${step.orderId}</span></p>
        </div>
        <p class="text-[11px] text-slate-400 dark:text-white mb-2.5 pl-[22px]">Complete information about your order</p>
        <div class="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 shadow-sm px-3 py-1 ${maximized ? 'grid grid-cols-2 gap-x-6' : ''}">
          ${rows.map(([l, v]) => detailRow(l, v)).join('')}
        </div>
      </div>`;
  }

  function materialStatusStepMarkup() {
    return `
      <div>
        <div class="flex items-center gap-2 mb-1">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#e31837]"></i>
          <p class="text-[13px] font-semibold text-slate-900 dark:text-white">Material Status</p>
        </div>
        <p class="text-[11px] text-slate-400 dark:text-white mb-2.5">The material ${MATERIAL_ID} is available at the following locations</p>
        <div class="space-y-2">
          ${MATERIAL_LOCATIONS.map((loc) => `
            <div class="flex items-center justify-between px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04]">
              <div>
                <p class="text-[11px] font-medium text-slate-800 dark:text-white/90">${loc.name}</p>
                <p class="text-[10px] text-slate-400 dark:text-white">Plant Code: ${loc.code}</p>
              </div>
              <span class="flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Available
              </span>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function podDetailsStepMarkup(step) {
    return `
      <div>
        <p class="text-[13px] font-semibold text-slate-900 dark:text-white mb-1">POD Details - ${step.orderId}</p>
        <p class="text-[12px] text-slate-500 dark:text-white leading-relaxed">
          Proof of delivery documents for this order are being fetched. This will be available shortly — please check back soon.
        </p>
      </div>`;
  }

  function claimReportStepMarkup(step, turnId) {
    const form = state.claimForms[turnId] || (state.claimForms[turnId] = { start: '', end: '', generated: false });
    return `
      <div>
        <div class="flex items-center gap-2 mb-1">
          <i data-lucide="shield-alert" class="w-3.5 h-3.5 text-[#e31837]"></i>
          <p class="text-[13px] font-semibold text-slate-900 dark:text-white">Claim Report - ${step.orderId}</p>
        </div>
        <p class="text-[11px] text-slate-400 dark:text-white mb-2.5">Select date range and generate your report</p>

        <div class="grid grid-cols-2 gap-2 mb-2.5">
          <div>
            <label class="block text-[10px] text-slate-400 dark:text-white mb-1">Start Date</label>
            <input type="date" data-claim-start="${turnId}" value="${form.start}" class="w-full px-2 py-1.5 text-[11px] bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-[#e31837]" />
          </div>
          <div>
            <label class="block text-[10px] text-slate-400 dark:text-white mb-1">End Date</label>
            <input type="date" data-claim-end="${turnId}" value="${form.end}" class="w-full px-2 py-1.5 text-[11px] bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-[#e31837]" />
          </div>
        </div>

        <button data-generate-claim="${turnId}" class="w-full flex items-center justify-center gap-2 px-3 py-2 bg-[#e31837] hover:brightness-110 text-white text-[12px] font-medium rounded-lg transition-all">
          <i data-lucide="calendar-days" class="w-3.5 h-3.5"></i> Generate Report
        </button>

        ${form.generated ? `
          <div class="mt-3 pt-3 border-t border-slate-100 dark:border-white/10">
            ${detailRow('Report Period', CLAIM_REPORT.period)}
            ${detailRow('Claim No', CLAIM_REPORT.claimNo)}
            ${detailRow('Order No', step.orderId)}
            ${detailRow('Claim Date', CLAIM_REPORT.claimDate)}
            ${detailRow('Claim Type', CLAIM_REPORT.claimType)}
            ${detailRow('Status', CLAIM_REPORT.status)}
            ${detailRow('Amount', CLAIM_REPORT.amount)}

            <p class="text-[11px] font-semibold text-slate-900 dark:text-white mt-3 mb-0.5">Insurance Claim Documents</p>
            <p class="text-[10px] text-slate-400 dark:text-white mb-2">Required documents for claim processing</p>
            <div class="space-y-1.5">
              ${CLAIM_DOCUMENTS.map((doc, i) => `
                <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                  <span class="text-[11px] text-slate-700 dark:text-white/80">${i + 1}. ${doc}</span>
                  <i data-lucide="download" class="w-3.5 h-3.5 text-slate-400 dark:text-white"></i>
                </div>`).join('')}
            </div>
          </div>` : ''}
      </div>`;
  }

  function partAvailabilityStepMarkup() {
    return `
      <div>
        <p class="text-[13px] font-semibold text-slate-900 dark:text-white mb-1">Part Availability</p>
        <p class="text-[12px] text-slate-500 dark:text-white leading-relaxed">
          This feature is coming soon. You'll be able to check real-time part availability across plants directly from here.
        </p>
      </div>`;
  }

  function callCentreStepMarkup() {
    return `
      <div>
        <div class="flex items-center gap-2 mb-1">
          <i data-lucide="phone-call" class="w-3.5 h-3.5 text-[#e31837]"></i>
          <p class="text-[13px] font-semibold text-slate-900 dark:text-white">Book a call with our support team</p>
        </div>
        <p class="text-[11px] text-slate-400 dark:text-white mb-2.5">Choose a convenient time for our experts to call you</p>
        <p class="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-white mb-2">
          <i data-lucide="clock-3" class="w-3.5 h-3.5"></i> Available Time Slots
        </p>
        <div class="grid grid-cols-2 gap-2">
          ${TIME_SLOTS.map((slot) => `
            <button data-go-step="${encodeURIComponent(JSON.stringify({ kind: 'call-confirmed', slot }))}" class="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] hover:border-[#e31837]/40 hover:bg-white dark:hover:bg-white/[0.08] text-[11px] font-medium text-slate-700 dark:text-white/80 transition-all">
              ${slot}
            </button>`).join('')}
        </div>
      </div>`;
  }

  function callConfirmedStepMarkup(step) {
    return `
      <div>
        <div class="flex items-center gap-2 mb-1">
          <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-500"></i>
          <p class="text-[13px] font-semibold text-slate-900 dark:text-white">Callback scheduled</p>
        </div>
        <p class="text-[12px] text-slate-500 dark:text-white leading-relaxed">
          One of our experts will call you at <span class="font-medium text-slate-800 dark:text-white/90">${step.slot}</span>. Thanks for reaching out!
        </p>
      </div>`;
  }

  function stepViewMarkup(step, maximized, turnId) {
    switch (step.kind) {
      case 'menu': return menuStepMarkup(maximized);
      case 'order-list': return orderListStepMarkup(step, maximized);
      case 'order-actions': return orderActionsStepMarkup(step, maximized);
      case 'order-details': return orderDetailsStepMarkup(step, maximized);
      case 'material-status': return materialStatusStepMarkup();
      case 'pod-details': return podDetailsStepMarkup(step);
      case 'claim-report': return claimReportStepMarkup(step, turnId);
      case 'part-availability': return partAvailabilityStepMarkup();
      case 'call-centre': return callCentreStepMarkup();
      case 'call-confirmed': return callConfirmedStepMarkup(step);
      default: return '';
    }
  }

  function botCardMarkup(turn, maximized) {
    const vote = state.feedback[turn.id];
    return `
      <div class="flex items-start gap-2">
        <div class="w-6 h-6 rounded-full bg-[#e31837] flex items-center justify-center flex-shrink-0 mt-0.5">
          <i data-lucide="bot" class="w-3 h-3 text-white"></i>
        </div>
        <div class="flex-1 min-w-0 bg-white dark:bg-slate-900/60 dark:backdrop-blur-xl border border-slate-100 dark:border-white/10 rounded-[18px] rounded-tl-[4px] shadow-sm dark:shadow-[0_8px_24px_rgba(0,0,0,0.4)] overflow-hidden">
          <div class="p-3.5">${stepViewMarkup(turn.step, maximized, turn.id)}</div>
          <div class="flex items-center justify-between px-3.5 py-2 border-t border-slate-100 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02]">
            <div class="flex items-center gap-3 text-[11px] text-[#231f20] dark:text-white">
              <button data-vote="${turn.id}:up" class="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors ${vote === 'up' ? 'text-emerald-600 dark:text-emerald-400' : ''}">
                <i data-lucide="thumbs-up" class="w-3 h-3"></i> Helpful
              </button>
              <button data-vote="${turn.id}:down" class="flex items-center gap-1 hover:text-rose-600 dark:hover:text-rose-400 transition-colors ${vote === 'down' ? 'text-rose-600 dark:text-rose-400' : ''}">
                <i data-lucide="thumbs-down" class="w-3 h-3"></i> Not Helpful
              </button>
            </div>
            ${turn.tag ? `<span class="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#e31837] text-white flex-shrink-0">${turn.tag}</span>` : ''}
          </div>
        </div>
      </div>`;
  }

  function widgetMarkup() {
    if (!state.open) {
      return `
        <button id="chatbot-fab" aria-label="Open chat assistant" class="fixed bottom-20 right-5 lg:bottom-6 lg:right-6 z-[500] w-[50px] h-[50px] rounded-full bg-[#e31837] hover:brightness-110 shadow-lg shadow-red-500/30 flex items-center justify-center transition-all hover:scale-110 active:scale-95">
          <i data-lucide="message-circle" class="w-[22px] h-[22px] text-white"></i>
          <span class="absolute -top-0.5 -right-0.5 w-[11px] h-[11px] bg-emerald-500 rounded-full border-2 border-white dark:border-[#0f0819] animate-pulse"></span>
        </button>`;
    }

    const sizeCls = state.maximized
      ? 'bottom-5 lg:bottom-8 right-5 lg:right-6 w-[calc(100vw-2.5rem)] lg:w-[calc(100vw-4rem)] h-[calc(100vh-2.5rem)] lg:h-[calc(100vh-4rem)] rounded-[20px]'
      : 'bottom-24 right-5 lg:bottom-24 lg:right-6 w-[calc(100vw-2.5rem)] max-w-[497px] max-h-[min(560px,calc(100vh-140px))] rounded-[28px]';

    return `
      <div id="chatbot-overlay" class="fixed inset-0 z-[499] bg-black/15 backdrop-blur-[2px] transition-opacity duration-300"></div>
      <div class="fixed z-[500] bg-gradient-to-br from-pink-300 via-rose-200 to-violet-300 dark:from-slate-900 dark:via-[#1a1030] dark:to-slate-900 border border-white/60 dark:border-white/10 shadow-[0_8px_30px_rgba(15,23,42,0.15)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col transition-all duration-300 ${sizeCls}">
        <div class="hidden dark:block absolute -top-16 -right-10 w-56 h-56 bg-[#e31837]/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="hidden dark:block absolute -bottom-20 -left-10 w-56 h-56 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div class="px-4 py-2.5 bg-[#e31837] border-b border-slate-100 dark:border-white/10 flex items-center justify-between flex-shrink-0">
          <div class="flex items-center gap-2.5">
            <div class="relative flex-shrink-0">
              <div class="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                <i data-lucide="bot" class="w-[15px] h-[15px] text-[#e31837]"></i>
              </div>
              <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#e31837]"></span>
            </div>
            <div>
              <p class="text-sm font-semibold text-white leading-tight">MDARPAN 6.0</p>
              <p class="text-[11px] text-emerald-100">Active now</p>
            </div>
          </div>
          <div class="flex items-center gap-1">
            <button id="chatbot-restart" aria-label="Restart conversation" class="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors">
              <i data-lucide="rotate-ccw" class="w-[15px] h-[15px]"></i>
            </button>
            <button id="chatbot-maximize" aria-label="${state.maximized ? 'Restore chat size' : 'Maximize chat'}" class="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors">
              <i data-lucide="${state.maximized ? 'minimize' : 'maximize'}" class="w-[14px] h-[14px]"></i>
            </button>
            <button id="chatbot-close" aria-label="Close chat" class="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors">
              <i data-lucide="x" class="w-[16px] h-[16px]"></i>
            </button>
          </div>
        </div>

        <div id="chatbot-transcript" class="relative flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4 bg-slate-50/60 dark:bg-black/10">
          ${state.turns.map((t) => botCardMarkup(t, state.maximized)).join('')}
        </div>
      </div>`;
  }

  function wireEvents() {
    const fab = document.getElementById('chatbot-fab');
    if (fab) fab.addEventListener('click', () => { state.open = true; render(); scrollToBottom(); });

    const overlay = document.getElementById('chatbot-overlay');
    if (overlay) overlay.addEventListener('click', () => { state.open = false; render(); });

    const closeBtn = document.getElementById('chatbot-close');
    if (closeBtn) closeBtn.addEventListener('click', () => { state.open = false; render(); });

    const restartBtn = document.getElementById('chatbot-restart');
    if (restartBtn) restartBtn.addEventListener('click', reset);

    const maxBtn = document.getElementById('chatbot-maximize');
    if (maxBtn) maxBtn.addEventListener('click', () => { state.maximized = !state.maximized; render(); });

    document.querySelectorAll('[data-go-step]').forEach((el) => {
      el.addEventListener('click', () => {
        const step = JSON.parse(decodeURIComponent(el.getAttribute('data-go-step')));
        go(step);
      });
    });

    document.querySelectorAll('[data-vote]').forEach((el) => {
      el.addEventListener('click', () => {
        const [id, vote] = el.getAttribute('data-vote').split(':');
        setVote(Number(id), vote);
      });
    });

    document.querySelectorAll('[data-claim-start]').forEach((el) => {
      el.addEventListener('input', () => {
        const id = Number(el.getAttribute('data-claim-start'));
        (state.claimForms[id] || (state.claimForms[id] = { start: '', end: '', generated: false })).start = el.value;
      });
    });
    document.querySelectorAll('[data-claim-end]').forEach((el) => {
      el.addEventListener('input', () => {
        const id = Number(el.getAttribute('data-claim-end'));
        (state.claimForms[id] || (state.claimForms[id] = { start: '', end: '', generated: false })).end = el.value;
      });
    });
    document.querySelectorAll('[data-generate-claim]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.getAttribute('data-generate-claim'));
        (state.claimForms[id] || (state.claimForms[id] = { start: '', end: '', generated: false })).generated = true;
        render();
      });
    });
  }

  function render() {
    const mount = document.getElementById('chatbot-mount');
    if (!mount) return;
    mount.innerHTML = widgetMarkup();
    if (window.lucide) window.lucide.createIcons();
    wireEvents();
  }

  window.MDarpanChatbot = {
    mount: function () {
      if (!document.getElementById('chatbot-mount')) {
        const div = document.createElement('div');
        div.id = 'chatbot-mount';
        document.body.appendChild(div);
      }
      render();
    },
  };
})();
