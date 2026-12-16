import { q, t } from './types';

export const quickVerbs = [
  q(
    'verb-patterns',
    'Đọc động từ/cụm từ đứng trước → chọn V-ing, to V hoặc V1.',
    { 'ing-infinitive': [0, 1], 'object-patterns': [0, 1], 'preposition-used-to': [0, 1, 2, 3] },
    [
      'Enjoy/avoid/finish/mind gợi ý V-ing; decide/want/hope/plan gợi ý to V trong các mẫu đang ôn.',
      'Modal và do/does/did khi là trợ động từ đi với V1. Let/make + O + V1 ở chủ động.',
      'Sau giới từ, nếu dùng một dạng động từ làm bổ ngữ thì thường là V-ing. Xác định to là giới từ hay dấu nguyên mẫu.',
    ],
    [
      'Look forward to / be used to / get used to + N/V-ing; used to + V1 nói thói quen quá khứ.',
      'Make + O + V1 nhưng be made + to V: They made me wait → I was made to wait.',
      'Remember/forget/stop/try/regret đổi nghĩa khi đổi dạng; không chọn chỉ bằng một từ khóa.',
    ],
    [
      t(
        'Danh sách động từ cần nhớ',
        ['Theo sau', 'Động từ thường gặp'],
        [
          [
            'V-ing',
            'enjoy, avoid, finish, mind, suggest, consider, admit, deny, practice/practise, keep, risk, imagine, postpone, miss',
          ],
          [
            'to V',
            'decide, want, hope, plan, agree, promise, refuse, expect, manage, offer, learn, pretend, afford, fail',
          ],
          [
            'V1',
            'modal + V1; do/does/did + V1; let/make + O + V1; had better + V1; would rather + V1',
          ],
        ],
      ),
      t(
        'Đổi dạng → đổi nghĩa',
        ['Cặp', 'to V: nghĩa và ví dụ', 'V-ing: nghĩa và ví dụ'],
        [
          [
            'remember',
            'nhớ việc cần làm: Remember to lock the door.',
            'nhớ đã làm: I remember locking the door.',
          ],
          [
            'forget',
            'quên làm: I forgot to call Mai.',
            'quên trải nghiệm: I will never forget meeting Mai.',
          ],
          [
            'stop',
            'dừng việc khác để làm: We stopped to rest.',
            'ngừng việc đang nói: We stopped talking.',
          ],
          ['try', 'cố gắng: Try to lift the box.', 'thử cách giải quyết: Try restarting the app.'],
          [
            'regret',
            'tiếc khi thông báo: We regret to inform you that the trip is cancelled.',
            'hối tiếc việc đã làm: I regret leaving early.',
          ],
        ],
      ),
    ],
    [
      ['ing-infinitive', 0],
      ['preposition-used-to', 0],
    ],
    ['decide To V enjoy V-ing be made look forward used to remember forget stop try regret'],
  ),
  q(
    'tenses',
    'Chọn theo mốc thời gian và ý nghĩa; dấu hiệu chỉ hỗ trợ.',
    {
      'present-simple': [0],
      'present-continuous': [0],
      'present-perfect': [0],
      'present-perfect-continuous': [0],
      'past-simple': [0],
      'past-continuous': [0],
      'past-perfect': [0],
      'past-perfect-continuous': [0],
      'future-simple': [0],
      'future-continuous': [0],
      'future-perfect': [0],
      'future-perfect-continuous': [0],
    },
    [
      'Did + V1; have/has/had + V3 khi là trợ động từ hoàn thành; will + V1.',
      'Since + điểm bắt đầu; for + thời lượng. Hai từ này không tự quyết định duy nhất một thì.',
      'Một hành động trước mốc quá khứ có thể dùng past perfect; xác định quan hệ trước–sau và điểm nhìn của người nói.',
    ],
    [
      'Không dùng hiện tại hoàn thành với mốc quá khứ đã kết thúc như yesterday trong mẫu thông thường.',
      'Know/own/believe ở nghĩa trạng thái thường không dùng tiếp diễn; một động từ đổi nghĩa có thể dùng được.',
      'By + mốc tương lai có thể gợi ý future perfect, nhưng vẫn phải đọc mục đích toàn câu.',
    ],
    [
      t(
        'Các thì dễ nhầm',
        ['Phân biệt', 'Chọn theo ý nghĩa', 'Ví dụ'],
        [
          [
            'Present simple / continuous',
            'thói quen, trạng thái / quá trình, tạm thời',
            'I work here. / I am working late this week.',
          ],
          [
            'Past simple / present perfect',
            'mốc quá khứ đã kết thúc / liên hệ hiện tại',
            'I saw Mai yesterday. / I have seen Mai before.',
          ],
          [
            'Past simple / continuous',
            'sự kiện / quá trình tại mốc quá khứ',
            'The phone rang while I was reading.',
          ],
          [
            'Past simple / past perfect',
            'sự kiện quá khứ / trước một mốc quá khứ khác',
            'She had left when I arrived.',
          ],
          [
            'Will / be going to',
            'dự đoán/quyết định… / kế hoạch hoặc bằng chứng hiện tại…',
            'I will answer it. / Look at the clouds; it is going to rain.',
          ],
        ],
      ),
    ],
    [
      ['present-simple', 0],
      ['past-perfect', 0],
    ],
    ['since for already yet just yesterday ago now every day by the time'],
  ),
  q(
    'agreement',
    'Tìm chủ ngữ chính, tạm bỏ cụm bổ nghĩa xen giữa rồi chia V.',
    { 'agreement-head': [0, 1, 2], 'agreement-coordination': [0, 1, 2], 'agreement-special': [2] },
    [
      'Each/every + N số ít; everyone/someone/nobody thường dùng V số ít.',
      'One of + N số nhiều nhưng chủ ngữ one chia V số ít.',
      'As well as/together with không đổi chủ ngữ chính; either…or/neither…nor thường hòa hợp với thành phần gần V.',
    ],
    [
      'A number of students are… khác the number of students is…; không chia theo danh từ gần nhất một cách mù quáng.',
      'Danh từ có -s chưa chắc số nhiều; cả cụm chỉ tiền/thời gian như một đơn vị có thể dùng V số ít.',
    ],
    [
      t(
        'Bảng ghi nhớ',
        ['Chủ ngữ', 'Chia động từ / ví dụ'],
        [
          ['each/every + N số ít; everyone/someone/nobody', 'V số ít: Everyone has a ticket.'],
          ['one of + N số nhiều', 'V số ít: One of my friends is here.'],
          ['a number of + N số nhiều', 'V số nhiều: A number of students are absent.'],
          ['the number of + N số nhiều', 'V số ít: The number of students is rising.'],
          ['both A and B', 'thường V số nhiều: Both Mai and Linh are ready.'],
          [
            'either A or B / neither A nor B',
            'thường theo B: Neither the teacher nor the students are late.',
          ],
          [
            'A as well as B / A together with B',
            'theo A: Linh, together with her friends, is here.',
          ],
          ['news, mathematics, physics', 'thường số ít: The news is good.'],
          ['police, people, cattle', 'thường số nhiều: The police are investigating.'],
        ],
      ),
    ],
    [
      ['agreement-head', 0],
      ['agreement-special', 0],
    ],
    ['everyone have has news mathematics physics police people cattle'],
  ),
  q(
    'modals',
    'Sau modal dùng V1; phân biệt nghĩa nghĩa vụ, cấm và không bắt buộc.',
    { 'modal-forms': [0, 1, 2], 'obligation-advice': [1, 2, 3], 'deduction-perfect': [0, 1, 3] },
    [
      'Can/could: khả năng, yêu cầu hoặc cho phép tùy câu; may/might: khả năng hoặc cho phép ở mẫu phù hợp.',
      'Must có thể là nghĩa vụ hoặc suy đoán mạnh; should thường đưa lời khuyên.',
      'Modal + have + V3 nhìn về quá khứ: kiểm tra là suy đoán, phê bình hay khả năng chưa thực hiện.',
    ],
    [
      'Mustn’t = cấm; don’t have to = không bắt buộc, vẫn được làm nếu muốn.',
      'Could have + V3 có thể là “có thể đã” hoặc khả năng/cơ hội đã không thực hiện, tùy ngữ cảnh.',
      'Had better + V1; ought to có to; have to cần chia have/has/had.',
    ],
    [
      t(
        'Modal theo nghĩa',
        ['Mẫu', 'Nghĩa / ví dụ'],
        [
          ['must / mustn’t', 'phải / không được: You mustn’t park here.'],
          ['don’t have to', 'không bắt buộc: You don’t have to attend.'],
          ['should / had better + V1', 'lời khuyên: You should rest. / You had better leave now.'],
          ['should have + V3', 'lẽ ra nên: You should have checked.'],
          ['must have + V3', 'suy đoán mạnh quá khứ: She must have left.'],
          ['may/might/could have + V3', 'có thể đã: He might have missed the bus.'],
        ],
      ),
    ],
    [
      ['obligation-advice', 0],
      ['deduction-perfect', 0],
    ],
    ['must not mustn’t dont have to should have could have'],
  ),
  q(
    'phrasal-verbs',
    'Học cả cụm + nghĩa + vị trí tân ngữ, không đoán từ tiểu từ.',
    { 'phrasal-structure': [0, 1, 2] },
    [
      'Cụm tách được: turn off the light / turn the light off; đại từ phải ở giữa: turn it off.',
      'Cụm không tách: look after her, không đảo her vào giữa.',
      'Đọc tân ngữ và chủ đề để chọn nghĩa: turn down có thể là vặn nhỏ hoặc từ chối.',
    ],
    [
      'Turn off it sai trong mẫu này; look her after sai khi nói chăm sóc.',
      'Một cụm có thể đổi nghĩa/cách dùng; không coi mọi verb + preposition là thành ngữ.',
    ],
    [
      t(
        'Cụm thường gặp',
        ['Cụm', 'Nghĩa / ví dụ'],
        [
          ['get up / get over', 'thức dậy / vượt qua: get over an illness'],
          ['take off / take care of', 'cất cánh, cởi / chăm sóc: take off your coat'],
          ['put off / put up with', 'hoãn / chịu đựng: put off the meeting'],
          ['look after / look for', 'chăm sóc / tìm: look for my keys'],
          ['turn on / turn down', 'bật / vặn nhỏ, từ chối: turn down an offer'],
          ['give up / give back', 'từ bỏ / trả lại: give it back'],
          ['bring up / come across', 'đề cập, nuôi dạy / tình cờ gặp: come across a word'],
          ['go on / make up', 'tiếp tục / bịa, làm hòa…: make up a story'],
          ['run out of / break down', 'hết / hỏng: run out of paper; the car broke down'],
        ],
      ),
    ],
    [
      ['phrasal-structure', 0],
      ['phrasal-common', 0],
    ],
    ['get take put look turn give bring come go make run break'],
  ),
];

// Editorial summaries, not text truncation. Formula and example cells are
// resolved from the same 12 tense sections used by the full handbook.
export const tenseCues: Record<string, { use: string; signal: string; trap: string }> = {
  'present-simple': {
    use: 'Thói quen, sự thật, trạng thái, lịch trình.',
    signal: 'every day; usually; often',
    trap: 'He/she/it thêm s/es; sau does dùng V1.',
  },
  'present-continuous': {
    use: 'Đang diễn ra, tạm thời, lịch hẹn đã sắp xếp.',
    signal: 'now; at the moment; this week',
    trap: 'Be + V-ing; tránh tiếp diễn với nghĩa trạng thái thông thường.',
  },
  'present-perfect': {
    use: 'Kết quả/trải nghiệm liên hệ hiện tại, kéo dài đến nay.',
    signal: 'since; for; already; yet; just',
    trap: 'Have/has + V3; không kết hợp mốc quá khứ kết thúc theo mẫu cơ bản.',
  },
  'present-perfect-continuous': {
    use: 'Nhấn quá trình/độ kéo dài đến hiện tại hoặc vừa dừng.',
    signal: 'for; since; all morning',
    trap: 'Have/has been + V-ing; không nhầm hoàn thành đơn nhấn kết quả.',
  },
  'past-simple': {
    use: 'Sự kiện/trạng thái trong quá khứ đã kết thúc.',
    signal: 'yesterday; last…; …ago',
    trap: 'Did + V1; be dùng was/were, không did be.',
  },
  'past-continuous': {
    use: 'Quá trình đang diễn ra tại mốc quá khứ.',
    signal: 'at 8 last night; while (tùy câu)',
    trap: 'Was/were + V-ing; sự kiện xen vào có thể dùng past simple.',
  },
  'past-perfect': {
    use: 'Trước một mốc quá khứ khác.',
    signal: 'by the time; before (tùy ngữ cảnh)',
    trap: 'Had + V3; không phải cứ hai hành động quá khứ đều bắt buộc dùng.',
  },
  'past-perfect-continuous': {
    use: 'Nhấn quá trình kéo dài đến mốc quá khứ.',
    signal: 'for; since; before (tùy ngữ cảnh)',
    trap: 'Had been + V-ing; phân biệt kết quả/hoàn tất với quá trình.',
  },
  'future-simple': {
    use: 'Dự đoán, quyết định tức thời, lời hứa…',
    signal: 'tomorrow; next… (không độc quyền)',
    trap: 'Will + V1; các cách nói tương lai khác cũng dùng tomorrow.',
  },
  'future-continuous': {
    use: 'Quá trình tại mốc tương lai.',
    signal: 'at this time tomorrow',
    trap: 'Will be + V-ing; không bỏ be.',
  },
  'future-perfect': {
    use: 'Hoàn tất trước/đến một mốc tương lai.',
    signal: 'by + mốc tương lai',
    trap: 'Will have + V3; xác định ý hoàn tất trước mốc.',
  },
  'future-perfect-continuous': {
    use: 'Độ kéo dài của quá trình đến mốc tương lai.',
    signal: 'for… by…',
    trap: 'Will have been + V-ing; phân biệt độ kéo dài với số lượng đã hoàn tất.',
  },
};
