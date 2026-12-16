import { q, t } from './types';

export const quickClauses = [
  q(
    'prepositions',
    'Đọc cả cụm: thời gian, vị trí, chuyển động hay kết hợp cố định?',
    { 'time-place': [0, 1, 2], 'time-contrast': [0, 1, 2] },
    [
      'In: tháng/năm/khoảng rộng; on: ngày/ngày cụ thể; at: giờ/điểm. Kiểm tra cụm cố định.',
      'Nếu theo sau là dạng động từ làm bổ ngữ giới từ, thường dùng V-ing: succeed in doing.',
      'Chọn theo quan hệ ý nghĩa; between không chỉ giới hạn đúng hai đối tượng.',
    ],
    [
      'During + cụm danh từ; while + mệnh đề. Không dùng during I was studying.',
      'Since two years sai khi nói độ dài; dùng for two years. By là hạn hoàn tất, until là kéo dài tới mốc.',
    ],
    [
      t(
        'In / On / At',
        ['Từ', 'Thời gian', 'Nơi chốn / cụm'],
        [
          ['in', 'in May; in 2026; in the morning', 'in a room; in a car; in the east'],
          ['on', 'on Monday; on Monday morning', 'on the table; on the bus'],
          ['at', 'at 7; at night', 'at home; at the entrance'],
        ],
      ),
      t(
        'Các cặp dễ nhầm',
        ['Cặp', 'Công thức / nghĩa', 'Ví dụ'],
        [
          ['since / for', 'since + mốc / for + thời lượng', 'since 2020 / for two years'],
          [
            'during / while',
            'during + NP / while + S + V',
            'during the lesson / while I was studying',
          ],
          [
            'by / until',
            'by + hạn xong / until + mốc kết thúc kéo dài',
            'Finish by 5. / Stay until 5.',
          ],
          [
            'between / among',
            'thực thể phân biệt / trong nhóm',
            'between Mai and Linh / among friends',
          ],
          ['in / into', 'ở trong / chuyển vào trong', 'in the room / walk into the room'],
          ['on / onto', 'trên bề mặt / chuyển lên', 'on the table / jump onto the table'],
        ],
      ),
      t(
        'Collocations cần nhớ',
        ['Tính từ + giới từ', 'Động từ + giới từ'],
        [
          ['interested in; good at; bad at; afraid of; proud of', 'depend on; listen to; wait for'],
          [
            'fond of; famous for; responsible for; different from; similar to',
            'belong to; apologize/apologise for; succeed in',
          ],
          ['married to; worried about; satisfied with', 'wait for the bus; listen to music'],
        ],
      ),
    ],
    [
      ['time-contrast', 0],
      ['time-place', 1],
    ],
    ['in the east since for during while by until interested in'],
  ),
  q(
    'conjunctions',
    'Nhìn thành phần phía sau, rồi phân biệt nghĩa nguyên nhân/tương phản.',
    { 'clause-or-phrase': [0, 1, 2, 3], 'conjunction-types': [2], 'punctuation-condition': [2] },
    [
      'Because/although/even though thường theo sau bởi S + V; because of/despite/in spite of nhận NP/V-ing.',
      'Dạng phù hợp chưa đủ: because chỉ nguyên nhân; although/despite chỉ nhượng bộ.',
      'Both…and/either…or/neither…nor/not only…but also cần hai phần song song về cấu trúc.',
    ],
    [
      'Không dùng although…but hoặc because…so để nối theo mẫu cơ bản.',
      'Despite the fact that + S + V là cấu trúc đúng; không học “sau despite tuyệt đối không có mệnh đề” mà bỏ qua cả cụm.',
    ],
    [
      t(
        'Mệnh đề hay cụm từ?',
        ['Mẫu', 'Nghĩa / ví dụ'],
        [
          ['because + S + V', 'vì: because it rained'],
          ['because of + N/V-ing', 'vì: because of the rain'],
          ['although/even though + S + V', 'mặc dù: although it rained'],
          ['despite/in spite of + N/V-ing', 'mặc dù: despite the rain'],
          ['so that + S + (modal +) V', 'để: Speak clearly so that everyone can hear.'],
          ['in order to + V1', 'để: I study in order to improve.'],
          ['unless + S + V', 'nếu không/trừ khi: Unless it rains, we will go.'],
        ],
      ),
    ],
    [
      ['clause-or-phrase', 0],
      ['conjunction-types', 1],
    ],
    ['because because of although despite in spite of so that unless'],
  ),
  q(
    'passive',
    'Chủ ngữ chịu tác động? Kiểm tra be đã chia + V3.',
    { 'passive-basics': [1, 2], 'passive-tenses': [0, 1, 2, 3] },
    [
      'Xác định ai làm và ai/cái gì chịu tác động; chọn chủ động hay bị động theo nghĩa.',
      'Thì nằm ở be/have/modal; động từ chính ở bị động dùng V3.',
      'By + tác nhân có thể lược khi không quan trọng/không biết; giữ nếu cần làm rõ.',
    ],
    [
      'Không dùng be + V1 thay be + V3. Không chuyển nội động từ như happen thành bị động thông thường.',
      'Make + O + V1 ở chủ động → be made + to V ở bị động.',
    ],
    [
      t(
        'Bị động thông dụng',
        ['Thì / dạng', 'Công thức'],
        [
          ['Hiện tại đơn', 'am/is/are + V3'],
          ['Quá khứ đơn', 'was/were + V3'],
          ['Hiện tại tiếp diễn', 'am/is/are being + V3'],
          ['Quá khứ tiếp diễn', 'was/were being + V3'],
          ['Hiện tại hoàn thành', 'have/has been + V3'],
          ['Quá khứ hoàn thành', 'had been + V3'],
          ['Tương lai đơn', 'will be + V3'],
          ['Modal', 'modal + be + V3'],
        ],
      ),
    ],
    [
      ['passive-basics', 0],
      ['passive-tenses', 0],
    ],
    ['be V3 passive made to'],
  ),
  q(
    'conditionals',
    'Phân biệt sự thật, khả năng thực tế và giả định trái thực tế.',
    { 'zero-first': [0, 1], 'second-third': [0, 1], 'mixed-alternatives': [0, 2] },
    [
      'Loại 0: điều kiện thường đúng. Loại 1: điều kiện tương lai được xem là có thể xảy ra.',
      'Loại 2: giả định hiện tại/tương lai; loại 3: giả định trái quá khứ.',
      'Mệnh đề chính có thể dùng can/may/could/might theo nghĩa; không chỉ will/would.',
    ],
    [
      'If + hiện tại khi nói điều kiện tương lai thông thường; không tự thêm will vào mọi if-clause.',
      'Unless có thể tương đương if…not khi nghĩa phù hợp; tránh phủ định hai lần làm đổi ý.',
      'Điều kiện hỗn hợp kết hợp hai mốc; không ép mọi câu về loại 0–3.',
    ],
    [
      t(
        'Bốn mẫu cơ bản',
        ['Loại', 'If-clause → mệnh đề chính', 'Ý nghĩa / ví dụ'],
        [
          ['0', 'present simple → present simple', 'sự thật: If ice melts, it becomes water.'],
          ['1', 'present simple → will + V1', 'khả năng thực tế: If it rains, we will stay home.'],
          ['2', 'past simple → would + V1', 'giả định hiện tại: If I had time, I would help.'],
          ['3', 'had + V3 → would have + V3', 'trái quá khứ: If I had known, I would have helped.'],
        ],
      ),
    ],
    [
      ['zero-first', 1],
      ['second-third', 0],
    ],
    ['cau dieu kien conditional unless if would have'],
  ),
  q(
    'relatives',
    'Nhìn danh từ được bổ nghĩa và vai trò còn thiếu trong mệnh đề.',
    { 'relative-words': [0, 1, 2, 3], 'defining-nondefining': [2], 'omission-reduction': [0] },
    [
      'Thiếu chủ ngữ chỉ người: who/that; thiếu tân ngữ chỉ người: whom/who/that trong mệnh đề xác định phù hợp.',
      'Whose thường đứng trước N để chỉ sở hữu. Where thay ý nơi chốn, không tự thay mọi which sau tên địa điểm.',
      'Chỉ lược đại từ quan hệ làm tân ngữ trong mệnh đề xác định phù hợp; không lược chủ ngữ.',
    ],
    [
      'Không dùng that trong mệnh đề không xác định có dấu phẩy; không lược đại từ ở dạng này.',
      'The city which I visited: thiếu O; the city where I lived: thiếu ý nơi chốn.',
    ],
    [
      t(
        'Từ quan hệ',
        ['Từ', 'Vai trò / ví dụ'],
        [
          ['who / whom', 'người, chủ ngữ / tân ngữ: the person who called / whom I met'],
          [
            'which / that',
            'which chỉ vật; that chỉ người/vật trong mệnh đề xác định: the book that I bought',
          ],
          ['whose + N', 'sở hữu: the girl whose bag was lost'],
          ['where / when / why', 'nơi chốn / thời gian / lý do: the place where we met'],
        ],
      ),
    ],
    [
      ['relative-words', 0],
      ['omission-reduction', 0],
    ],
    ['who whom whose which that where when why'],
  ),
  q(
    'reported',
    'Đổi điểm nhìn người nói và mốc thời gian; giữ trật tự câu kể khi tường thuật câu hỏi.',
    {
      'reported-statements': [0, 1, 2],
      'reported-questions': [0, 1],
      'reported-directives': [0, 1],
    },
    [
      'Say (that)… nhưng tell + O + (that)…; kiểm tra tân ngữ người nhận.',
      'Câu hỏi tường thuật: ask + if/whether hoặc wh-word + S + V, không đảo trợ động từ.',
      'Tell/ask/remind + O + (not) to V; suggest + V-ing/that-clause.',
    ],
    [
      'Không lùi thì máy móc nếu sự thật vẫn đúng/ngữ cảnh giữ nguyên mốc. Thay today/here theo điểm nhìn thực tế.',
      'Không dùng suggest me to go theo mẫu này; dùng suggest going hoặc suggest that I go.',
    ],
    [
      t(
        'Đổi dạng thường gặp',
        ['Trực tiếp', 'Tường thuật khi cần đổi mốc'],
        [
          ['present simple / continuous', 'past simple / continuous'],
          ['present perfect / past simple', 'past perfect'],
          ['will / can', 'would / could'],
          ['today / tomorrow / yesterday', 'that day / the next day / the day before'],
          ['now / here / this', 'then / there / that (tùy điểm nhìn)'],
        ],
      ),
    ],
    [
      ['reported-statements', 0],
      ['reported-questions', 0],
    ],
    ['say tell ask reported speech backshift'],
  ),
  q(
    'questions',
    'Kiểm tra trực tiếp/gián tiếp và từ hỏi đang làm chủ ngữ hay tân ngữ.',
    { 'direct-questions': [0, 1, 2], 'indirect-questions': [0, 1], 'question-tags': [0, 1, 2] },
    [
      'Câu hỏi trực tiếp thường đảo trợ động từ/be/modal; câu hỏi chủ ngữ không thêm do theo mẫu cơ bản.',
      'Câu hỏi gián tiếp dùng S + V: Do you know where she lives?',
      'Câu đuôi bám trợ động từ, thì, chủ ngữ và tính khẳng định/phủ định của vế chính.',
    ],
    [
      'Never/hardly/nobody mang nghĩa phủ định nên thường đi với câu đuôi khẳng định.',
      'I am…, aren’t I?; Let’s…, shall we?; mệnh lệnh thường dùng will you? theo ngữ cảnh.',
    ],
    [
      t(
        'Mẫu dễ nhầm',
        ['Mẫu', 'Ví dụ'],
        [
          ['Hỏi chủ ngữ / tân ngữ', 'Who called you? / Who did you call?'],
          ['Gián tiếp: wh + S + V', 'Could you tell me where the station is?'],
          ['Khẳng định → đuôi phủ định', 'She is ready, isn’t she?'],
          ['Phủ định → đuôi khẳng định', 'He doesn’t drive, does he?'],
          ['Nghĩa phủ định', 'She hardly speaks, does she?'],
        ],
      ),
    ],
    [
      ['direct-questions', 0],
      ['question-tags', 0],
    ],
    ['question tags indirect hardly aren’t shall we'],
  ),
  q(
    'wishes',
    'Xác định điều ước về hiện tại, quá khứ hay mong sự thay đổi.',
    { 'wish-ifonly': [0, 1, 2, 3], 'prefer-rather': [0, 2, 3], 'time-better': [1, 2] },
    [
      'Wish/if only + quá khứ đơn: khác hiện tại; + had V3: hối tiếc quá khứ.',
      'Wish + would thường mong sự thay đổi/sẵn lòng ở người hoặc tình huống; không thay mọi điều ước bằng would.',
      'Would rather cùng chủ ngữ + V1; khác chủ ngữ + S + quá khứ đơn để nói mong muốn hiện tại/tương lai.',
    ],
    [
      'Prefer V-ing to V-ing, không dùng than trong mẫu này. Would rather V1 than V1.',
      'It’s high time + S + quá khứ đơn không có nghĩa đang kể chuyện quá khứ.',
    ],
    [
      t(
        'Cấu trúc và nghĩa',
        ['Mẫu', 'Ví dụ / ý nghĩa'],
        [
          ['wish + past simple', 'I wish I had more time. (hiện tại không có nhiều thời gian)'],
          ['wish + had V3', 'I wish I had studied earlier. (hối tiếc quá khứ)'],
          ['wish + would + V1', 'I wish the noise would stop. (mong thay đổi)'],
          ['would prefer to V / would rather V1', 'I would prefer to stay. / I would rather stay.'],
          ['It’s time/high time + S + past simple', 'It’s time we left. (đến lúc đi rồi)'],
        ],
      ),
    ],
    [
      ['wish-ifonly', 0],
      ['prefer-rather', 0],
    ],
    ['wish if only prefer would rather high time'],
  ),
  q(
    'transformations',
    'Học mẫu nhưng kiểm tra nghĩa, chủ ngữ, thì và đại từ sau khi viết lại.',
    {
      'degree-transformation': [0, 1, 2, 3],
      'time-cause-concession': [0],
      'object-constructions': [0, 1, 2, 3],
    },
    [
      'Too mang ý quá mức; enough là đủ; so/such…that diễn tả mức độ và hệ quả.',
      'Spend: chủ ngữ người + thời gian + V-ing; take: It takes + O + thời gian + to V.',
      'Khi đổi nguyên nhân/nhượng bộ, đổi đúng mệnh đề ↔ cụm danh từ và giữ nghĩa.',
    ],
    [
      'Adj/Adv + enough nhưng enough + N. Such a useful book nhưng such useful books.',
      'Prevent + O + from V-ing khác allow/advise/remind + O + to V; không trộn mẫu.',
    ],
    [
      t(
        'Cấu trúc cần học thuộc',
        ['Công thức', 'Nghĩa / ví dụ ngắn'],
        [
          ['too + Adj/Adv + to V', 'quá…không thể: too tired to work'],
          ['Adj/Adv + enough + to V', 'đủ…để: old enough to drive'],
          ['enough + N + to V', 'đủ: enough time to rest'],
          ['so + Adj/Adv + that + S + V', 'đến mức: so tired that I fell asleep'],
          ['such + (a/an) + Adj + N + that + S + V', 'đến mức: such a cold day that we stayed in'],
          [
            'spend + time + V-ing / It takes + O + time + to V',
            'dành/mất thời gian: I spend an hour reading.',
          ],
          [
            'prefer V-ing to V-ing / would rather V1 than V1',
            'thích hơn: I prefer reading to watching TV.',
          ],
          [
            'be worth / can’t help / have difficulty / be busy + V-ing',
            'đáng / không thể không / khó / bận: This book is worth reading.',
          ],
          ['prevent + O + from V-ing', 'ngăn: The rain prevented us from leaving.'],
          ['allow/advise/remind + O + to V', 'cho phép/khuyên/nhắc: She reminded me to call.'],
          ['would like + to V', 'muốn lịch sự: I would like to join.'],
        ],
      ),
    ],
    [
      ['degree-transformation', 0],
      ['object-constructions', 0],
    ],
    [
      'enough tall too such spend takes worth cant help difficulty busy prevent allow advise remind',
    ],
  ),
];
