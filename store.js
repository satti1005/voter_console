/* Shared sample data for the admin console and facilitator app wireframes.
   Records stay in this browser only. Nothing is sent to a server. */
(function () {
  const KEY = 'cvc.wireframe.v2';

  const FIELDS = [
    { key: 'name', label: 'Name', group: 'Identity', on: false, control: 'text' },
    { key: 'father', label: "Father's name", group: 'Identity', on: false, control: 'text' },
    { key: 'husband', label: "Husband's name", group: 'Identity', on: true, control: 'text' },
    { key: 'gender', label: 'Gender', group: 'Identity', on: false, control: 'gender' },
    { key: 'age', label: 'Age', group: 'Identity', on: true, control: 'number' },
    { key: 'aadhaar', label: 'Aadhaar', group: 'Identity', on: false, control: 'text' },
    { key: 'epic', label: 'EPIC', group: 'Identity', on: false, control: 'text' },
    { key: 'address', label: 'Address', group: 'Contact', on: true, control: 'textarea' },
    { key: 'profession', label: 'Profession', group: 'Profile', on: true, control: 'profession' },
    { key: 'caste', label: 'Caste', group: 'Profile', on: false, control: 'caste' },
    { key: 'religion', label: 'Religion', group: 'Profile', on: false, control: 'religion' },
    { key: 'income', label: 'Income', group: 'Profile', on: false, control: 'income' },
    { key: 'party', label: 'Fixed party', group: 'Profile', on: false, control: 'party' },
    { key: 'facilities', label: 'Govt facilities', group: 'Profile', on: false, control: 'facility' },
    { key: 'photo', label: 'Photos (up to 3)', group: 'Photos', on: true, control: 'photo' }
  ];

  function stamp() {
    return new Date().toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit'
    });
  }

  function defaultAccess() {
    const access = {};
    FIELDS.forEach(function (field) { access[field.key] = field.on; });
    return access;
  }

  function makeVoters() {
    const rows = [
      ['Asha Sample', 'F', 22, '12', '101', '201', '301', 'Profession B', 'Caste A', 'Religion A', 1, '3 Sample Street', '', 'Below 1 lakh', 'Undeclared', 'Ration card'],
      ['Bala Sample', 'M', 28, '13', '101', '', '', 'Profession A', 'Caste B', 'Religion B', 0, '8 Sample Street', '', '1-3 lakh', 'Party A', 'None'],
      ['Charan Sample', 'F', 34, '12', '101', '201', '', 'Profession B', 'Caste A', 'Religion A', 1, '5 Sample Street', 'Arun Sample', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Divya Sample', 'M', 40, '13', '101', '', '301', 'Profession A', 'Caste B', 'Religion A', 0, '9 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Eshan Sample', 'M', 46, '12', '102', '201', '', 'Profession A', 'Caste A', 'Religion B', 0, '6 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Farah Sample', 'F', 52, '13', '102', '', '301', 'Profession B', 'Caste B', 'Religion B', 1, '11 Sample Street', 'Karim Sample', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Gopi Sample', 'M', 61, '12', '', '', '', 'Profession A', 'Caste A', 'Religion A', 0, '', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Hema Sample', 'F', 70, '13', '', '', '', 'Profession B', 'Caste B', 'Religion B', 0, '15 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Indra Sample', 'F', 31, '12', '101', '201', '301', 'Profession A', 'Caste A', 'Religion B', 1, '4 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Rajesh Sample', 'M', 25, '12', '102', '', '', 'Profession B', 'Caste B', 'Religion A', 0, '7 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Kala Sample', 'F', 38, '13', '', '201', '', 'Profession A', 'Caste A', 'Religion A', 0, '10 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded'],
      ['Lokesh Sample', 'T', 29, '12', '101', '', '', 'Profession B', 'Caste B', 'Religion B', 0, '2 Sample Street', '', 'Not recorded', 'Not recorded', 'Not recorded']
    ];
    return rows.map(function (row, index) {
      return {
        id: 'v' + (index + 1),
        sl: index + 1,
        aadhaar: 'XXXX XXXX ' + (4100 + index),
        epic: 'SMP' + String(index).padStart(7, '0'),
        constituency: '1001',
        name: row[0],
        gender: row[1],
        age: row[2],
        part: row[3],
        boothType: row[3] === '12' ? 'Main' : 'Aux',
        facilitator: row[4],
        agent: row[5],
        head: row[6],
        profession: row[7],
        caste: row[8],
        religion: row[9],
        photoCount: row[10],
        address: row[11],
        husband: row[12],
        father: 'Parent Sample',
        income: row[13],
        party: row[14],
        facilities: row[15]
      };
    });
  }

  function southVoters() {
    const rows = [
      ['Nila Sample', 'F', 26, '12', '101', 1, '1 South Street'],
      ['Omar Sample', 'M', 33, '12', '101', 0, '2 South Street'],
      ['Pooja Sample', 'F', 41, '21', '', 0, '3 South Street'],
      ['Qadir Sample', 'M', 58, '21', '101', 1, '4 South Street']
    ];
    return rows.map(function (row, index) {
      return {
        id: 's' + (index + 1),
        sl: index + 1,
        aadhaar: 'XXXX XXXX ' + (5100 + index),
        epic: 'SMP' + String(1000000 + index),
        constituency: '1002',
        name: row[0],
        gender: row[1],
        age: row[2],
        part: row[3],
        boothType: row[3] === '12' ? 'Main' : 'Aux',
        facilitator: row[4],
        agent: '',
        head: '',
        profession: index % 2 ? 'Profession A' : 'Profession B',
        caste: index % 2 ? 'Caste B' : 'Caste A',
        religion: index % 2 ? 'Religion B' : 'Religion A',
        photoCount: row[5],
        address: row[6],
        husband: '',
        father: 'Parent Sample',
        income: 'Not recorded',
        party: 'Not recorded',
        facilities: 'Not recorded'
      };
    });
  }

  function seed() {
    return {
      constituencies: [
        { code: '1001', name: 'Sample North' },
        { code: '1002', name: 'Sample South' }
      ],
      booths: [
        { constituency: '1001', part: '12', type: 'Main', name: 'Sample School', address: '1 Sample Road' },
        { constituency: '1001', part: '13', type: 'Aux', name: 'Sample Hall', address: '2 Sample Road' },
        { constituency: '1002', part: '12', type: 'Main', name: 'South School', address: '9 South Road' },
        { constituency: '1002', part: '21', type: 'Aux', name: 'South Hall', address: '10 South Road' }
      ],
      facilitators: [
        { constituency: '1001', code: '101', name: 'Ravi Demo', part: '12', boothType: 'Main', address: '12 Sample Street', phone: '9000000000', email: 'ravi@example.com', photoCount: 1 },
        { constituency: '1001', code: '102', name: 'Meena Demo', part: '13', boothType: 'Aux', address: '13 Sample Street', phone: '9000000001', email: 'meena@example.com', photoCount: 0 },
        { constituency: '1002', code: '101', name: 'Priya Demo', part: '12', boothType: 'Main', address: '19 South Street', phone: '9000000010', email: 'priya@example.com', photoCount: 0 }
      ],
      agents: [
        { constituency: '1001', code: '201', name: 'Arun Demo', part: '12', boothType: 'Main', address: '21 Sample Street', phone: '9000000002', email: 'arun@example.com', photoCount: 0 }
      ],
      heads: [
        { constituency: '1001', code: '301', name: 'Latha Demo', part: '12', boothType: 'Main', address: '31 Sample Street', phone: '9000000003', email: 'latha@example.com', photoCount: 1 }
      ],
      castes: [
        { code: '1', name: 'Caste A' },
        { code: '2', name: 'Caste B' }
      ],
      religions: [
        { code: '1', name: 'Religion A' },
        { code: '2', name: 'Religion B' }
      ],
      professions: [
        { code: '1', name: 'Profession A' },
        { code: '2', name: 'Profession B' }
      ],
      options: {
        income: ['Not recorded', 'Below 1 lakh', '1-3 lakh', '3-6 lakh', 'Above 6 lakh'],
        party: ['Not recorded', 'Party A', 'Party B', 'Undeclared'],
        facilities: ['Not recorded', 'None', 'Ration card', 'Pension', 'Housing', 'Scholarship']
      },
      voters: makeVoters().concat(southVoters()),
      approvals: [
        {
          id: 'a1', voterId: 'v1', field: 'address', label: 'Address',
          from: '3 Sample Street', to: '14 New Sample Street', add: 0,
          by: 'Ravi Demo', byCode: '101', ac: '1001', at: '09 Dec 2026, 6:40 pm',
          status: 'pending', reason: '', decidedAt: '', decidedBy: ''
        },
        {
          id: 'a2', voterId: 'v2', field: 'age', label: 'Age',
          from: '28', to: '29', add: 0,
          by: 'Ravi Demo', byCode: '101', ac: '1001', at: '09 Dec 2026, 6:42 pm',
          status: 'pending', reason: '', decidedAt: '', decidedBy: ''
        },
        {
          id: 'a3', voterId: 's1', field: 'address', label: 'Address',
          from: '1 South Street', to: '8 New South Street', add: 0,
          by: 'Priya Demo', byCode: '101', ac: '1002', at: '09 Dec 2026, 7:05 pm',
          status: 'pending', reason: '', decidedAt: '', decidedBy: ''
        }
      ],
      audit: [
        { id: 'l1', at: '09 Dec 2026, 6:10 pm', actor: 'System', action: 'Loaded Sample North (1001) and Sample South (1002).' },
        { id: 'l2', at: '09 Dec 2026, 6:40 pm', actor: 'Ravi Demo', action: 'Submitted an address update for Asha Sample in Sample North.' },
        { id: 'l3', at: '09 Dec 2026, 6:42 pm', actor: 'Ravi Demo', action: 'Submitted an age update for Bala Sample in Sample North.' },
        { id: 'l4', at: '09 Dec 2026, 7:05 pm', actor: 'Priya Demo', action: 'Submitted an address update for Nila Sample in Sample South.' }
      ],
      fieldAccess: defaultAccess()
    };
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function normalize(data) {
    const fresh = seed();
    if (!data || !Array.isArray(data.voters)) return fresh;
    ['constituencies', 'booths', 'facilitators', 'agents', 'heads', 'castes', 'religions', 'professions', 'voters', 'approvals', 'audit'].forEach(function (key) {
      if (!Array.isArray(data[key])) data[key] = fresh[key];
    });
    if (!data.options) data.options = fresh.options;
    data.fieldAccess = Object.assign(defaultAccess(), data.fieldAccess || {});
    return data;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        const data = seed();
        save(data);
        return data;
      }
      const parsed = JSON.parse(raw);
      if (!parsed.constituencies || !parsed.voters[0] || !parsed.voters[0].constituency) {
        const fresh = seed();
        save(fresh);
        return fresh;
      }
      return normalize(parsed);
    } catch (error) {
      const data = seed();
      save(data);
      return data;
    }
  }

  function reset() {
    localStorage.removeItem(KEY);
    const data = seed();
    save(data);
    return data;
  }

  function addAudit(data, actor, action) {
    data.audit.unshift({ id: 'l' + Date.now().toString(36), at: stamp(), actor: actor, action: action });
    if (data.audit.length > 200) data.audit.length = 200;
  }

  window.CVC = {
    KEY: KEY,
    FIELDS: FIELDS,
    stamp: stamp,
    seed: seed,
    load: load,
    save: save,
    reset: reset,
    addAudit: addAudit
  };
})();
