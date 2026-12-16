import { chapter as c, section as s, ex, err } from '../types';

export const verbs = [
  c('tenses', 'Verb Tenses', 'Các thì và cách nhìn thời gian', [
    s(
      'tense-keys',
      'Tense, aspect and verb forms',
      'Ký hiệu, thời và thể',
      'Tense định vị thời gian theo ngữ cảnh; aspect cho biết cách nhìn hành động: thói quen/sự kiện, quá trình, liên hệ một mốc hoặc độ kéo dài. “12 thì” là cách tổ chức học phổ biến kết hợp thời gian với các thể, không phải 12 cách chỉ đổi một từ.',
      [
        'V1 = nguyên mẫu; V2 = quá khứ; V3 = quá khứ phân từ',
        'V-ing = dạng -ing; S = chủ ngữ; O = tân ngữ',
        'simple / continuous / perfect / perfect continuous',
      ],
      [
        'Sau do/does/did và động từ khuyết thiếu dùng V1. Sau have/has/had trong thể hoàn thành dùng V3. Sau be trong tiếp diễn dùng V-ing.',
        'Chia ngôi ở trợ động từ đầu tiên: she has been studying, không phải she have been studies. Khi đổi phủ định/câu hỏi giữ phần còn lại theo đúng chuỗi.',
      ],
      [
        ex(
          'She has been studying for an hour.',
          'Cô ấy đã học được một giờ và vẫn đang học.',
          'has been studying',
        ),
        ex(
          'Did he finish the report?',
          'Anh ấy đã hoàn thành báo cáo chưa?',
          'Did he finish',
          'Did đã đánh dấu quá khứ nên finish trở về V1.',
        ),
      ],
      [
        'Dấu hiệu như yesterday, since, now là gợi ý; ý nghĩa toàn câu và mốc tham chiếu quyết định dạng phù hợp.',
      ],
      [err('Did she went home?', 'Did she go home?', 'Sau did dùng V1, không dùng V2.')],
    ),
    s(
      'present-simple',
      'Present Simple',
      'Hiện tại đơn',
      'Diễn tả thói quen, sự thật, trạng thái tương đối ổn định và lịch trình cố định. Hiện tại đơn không có nghĩa mọi hành động đều đang diễn ra ngay lúc nói.',
      [
        '(+): S + V1(s/es)',
        '(−): S + do/does not + V1',
        '(?): Do/Does + S + V1?',
        'Be: S + am/is/are; S + am/is/are not; Am/Is/Are + S?',
      ],
      [
        'Ngôi he/she/it thêm -s/-es; sau does động từ trở về V1. Thói quen cần phân biệt với hành động đang diễn ra hoặc tình huống tạm thời.',
        'Dùng cho lịch trình: The course starts next Monday. Trong mệnh đề thời gian/điều kiện có nghĩa tương lai, thường dùng hiện tại thay will.',
      ],
      [
        ex('The sun rises in the east.', 'Mặt trời mọc ở phía đông.', 'rises'),
        ex('She does not study on Sundays.', 'Cô ấy không học vào Chủ nhật.', 'does not study'),
        ex('Are you ready?', 'Bạn đã sẵn sàng chưa?', 'Are you'),
      ],
      [
        'Phụ âm+y → -ies (study/studies); tận cùng s/sh/ch/x/o thường thêm -es (watch/watches, go/goes); have → has. Be không dùng do/does để hỏi/phủ định trong mẫu cơ bản.',
      ],
      [
        err(
          'She doesn’t likes coffee.',
          'She doesn’t like coffee.',
          'Does đã chia ngôi; động từ chính dùng V1.',
        ),
      ],
      {
        signals: ['usually, often, sometimes, always', 'every day/week; on Mondays'],
        table: {
          headers: ['Hiện tại đơn', 'Hiện tại tiếp diễn'],
          rows: [
            ['I work at a library.', 'I am working late this week.'],
            ['Nghề nghiệp/thói quen ổn định', 'Tình huống tạm thời hoặc đang diễn ra'],
          ],
        },
      },
    ),
    s(
      'present-continuous',
      'Present Continuous',
      'Hiện tại tiếp diễn',
      'Nhìn hành động như một quá trình đang diễn ra quanh lúc nói, một tình huống tạm thời hoặc sự thay đổi đang phát triển.',
      [
        '(+): S + am/is/are + V-ing',
        '(−): S + am/is/are not + V-ing',
        '(?): Am/Is/Are + S + V-ing?',
      ],
      [
        'Không chỉ diễn tả đúng giây đang nói: I am reading a long novel this month nói về hoạt động hiện tại quanh một giai đoạn.',
        'Dùng cho kế hoạch tương lai đã sắp xếp: We are meeting the tutor tomorrow. Always + tiếp diễn có thể diễn tả thái độ về việc lặp lại.',
      ],
      [
        ex('Linh is checking her notes now.', 'Linh đang kiểm tra ghi chú lúc này.', 'is checking'),
        ex(
          'We are meeting our lecturer on Friday.',
          'Chúng tôi đã hẹn gặp giảng viên vào thứ Sáu.',
          'are meeting',
        ),
      ],
      [
        'Bỏ e câm trước -ing (write/writing), ie → y (lie/lying), gấp phụ âm trong mẫu CVC có trọng âm phù hợp (run/running). Thường tránh tiếp diễn với trạng thái như know, own, believe.',
      ],
      [
        err(
          'I am knowing the answer.',
          'I know the answer.',
          'Know ở nghĩa biết là trạng thái, thường dùng hiện tại đơn.',
        ),
      ],
      { signals: ['now, at the moment, currently', 'this week, these days (tùy ngữ cảnh)'] },
    ),
    s(
      'present-perfect',
      'Present Perfect',
      'Hiện tại hoàn thành',
      'Liên hệ một sự kiện/trạng thái trước hiện tại với hiện tại: kết quả còn thấy, trải nghiệm đến nay hoặc tình huống bắt đầu trước đây và vẫn còn.',
      ['(+): S + have/has + V3', '(−): S + have/has not + V3', '(?): Have/Has + S + V3?'],
      [
        'Nhấn mạnh điều đã xảy ra và ý nghĩa hiện tại mà không định vị bằng một mốc quá khứ đã kết thúc. Với for/since có thể diễn tả trạng thái kéo dài.',
        'Have been to nói đã đi và trở về; have gone to thường nói đã đi và hiện còn ở đó hoặc trên đường.',
      ],
      [
        ex(
          'I have lost my student card, so I cannot enter.',
          'Tôi làm mất thẻ sinh viên nên không vào được.',
          'have lost',
        ),
        ex('She has known Mai since 2021.', 'Cô ấy quen Mai từ năm 2021 đến nay.', 'has known'),
      ],
      [
        'Không dùng với yesterday/last year trong một mệnh đề xác định quá khứ đã kết thúc. Today/this week có thể dùng hoàn thành nếu người nói xem khoảng thời gian vẫn mở.',
      ],
      [
        err(
          'I have met her yesterday.',
          'I met her yesterday.',
          'Yesterday định vị một lần gặp trong quá khứ đã kết thúc.',
        ),
      ],
      {
        signals: ['ever, never, already, yet, just', 'so far, up to now, since, for'],
        table: {
          headers: ['Present perfect', 'Past simple'],
          rows: [
            ['I have read this book.', 'I read this book last year.'],
            ['Trải nghiệm/kết quả tính đến hiện tại', 'Sự kiện ở mốc quá khứ đã xác định'],
          ],
        },
      },
    ),
    s(
      'present-perfect-continuous',
      'Present Perfect Continuous',
      'Hiện tại hoàn thành tiếp diễn',
      'Nhấn mạnh quá trình hoặc độ kéo dài của một hoạt động bắt đầu trước hiện tại, vẫn tiếp tục hoặc vừa dừng và để lại dấu vết.',
      [
        '(+): S + have/has been + V-ing',
        '(−): S + have/has not been + V-ing',
        '(?): Have/Has + S + been + V-ing?',
      ],
      [
        'Dùng khi quan tâm làm bao lâu, hoạt động đang tiếp diễn hoặc kết quả thể chất của quá trình, thay vì số sản phẩm hoàn thành.',
        'Có thể diễn tả hoạt động lặp lại gần đây: I have been taking the bus this week.',
      ],
      [
        ex(
          'I have been revising for two hours.',
          'Tôi đã ôn bài được hai giờ.',
          'have been revising',
        ),
        ex(
          'Her eyes are tired because she has been reading.',
          'Mắt cô ấy mỏi vì cô ấy vừa đọc liên tục.',
          'has been reading',
        ),
      ],
      [
        'Động từ trạng thái thường dùng hoàn thành đơn: have known, không phải have been knowing. Không dùng tiếp diễn để nhấn một số lượng sản phẩm đã hoàn thành.',
      ],
      [
        err(
          'I have been writing three essays, and all are finished.',
          'I have written three essays, and all are finished.',
          'Khi tập trung số lượng hoàn tất, dùng hoàn thành đơn.',
        ),
      ],
      {
        signals: ['for, since, how long', 'all morning, recently, lately'],
        table: {
          headers: ['Kết quả/số lượng', 'Quá trình/độ dài'],
          rows: [
            ['She has read five chapters.', 'She has been reading for an hour.'],
            ['Năm chương đã đọc xong', 'Hoạt động đọc kéo dài một giờ'],
          ],
        },
      },
    ),
    s(
      'past-simple',
      'Past Simple',
      'Quá khứ đơn',
      'Diễn tả sự kiện, thói quen hoặc trạng thái ở một giai đoạn quá khứ đã kết thúc. Có thể dùng để kể chuỗi sự việc theo thứ tự.',
      [
        '(+): S + V2 / V-ed',
        '(−): S + did not + V1',
        '(?): Did + S + V1?',
        'Be: S + was/were; S + was/were not; Was/Were + S?',
      ],
      [
        'Động từ có quy tắc thêm -ed; động từ bất quy tắc phải học V2. Với be, I/he/she/it thường was, you/we/they were.',
        'Trong câu kể, các hành động quá khứ đơn nối nhau thường hiểu theo thứ tự trình bày: opened, read, replied.',
      ],
      [
        ex('We submitted the assignment yesterday.', 'Chúng tôi nộp bài tập hôm qua.', 'submitted'),
        ex(
          'She was absent, but she did not miss the test.',
          'Cô ấy vắng mặt nhưng không bỏ lỡ bài kiểm tra.',
          'did not miss',
        ),
      ],
      [
        'Nếu dùng did trong câu hỏi/phủ định thì không đánh dấu quá khứ ở động từ chính. Dùng quá khứ đơn không nhất thiết có trạng từ chỉ thời gian viết ra nếu ngữ cảnh đã rõ.',
      ],
      [err('He didn’t finished the task.', 'He didn’t finish the task.', 'Sau did not dùng V1.')],
      { signals: ['yesterday, ago, last week/year', 'in 2019; when I was a child'] },
    ),
    s(
      'past-continuous',
      'Past Continuous',
      'Quá khứ tiếp diễn',
      'Mô tả hành động đang diễn ra tại một mốc quá khứ, làm bối cảnh cho một sự kiện khác hoặc hai hoạt động song song.',
      ['(+): S + was/were + V-ing', '(−): S + was/were not + V-ing', '(?): Was/Were + S + V-ing?'],
      [
        'Hành động đang diễn ra có thể bị sự kiện ngắn hơn chen vào, thường là quá khứ đơn. Khi hai hoạt động đồng thời được nhìn như quá trình, cả hai có thể dùng tiếp diễn.',
        'When và while không tự quyết định thì; xét ý nghĩa từng hành động.',
      ],
      [
        ex('I was reading when the phone rang.', 'Tôi đang đọc thì điện thoại reo.', 'was reading'),
        ex(
          'While Mai was cooking, Linh was setting the table.',
          'Trong khi Mai nấu ăn, Linh đang dọn bàn.',
          'was setting',
        ),
      ],
      [
        'Không bắt buộc mọi mệnh đề sau when là quá khứ đơn hoặc sau while là tiếp diễn: quy tắc tùy nghĩa và cách nhìn.',
      ],
      [err('They was studying at eight.', 'They were studying at eight.', 'They đi với were.')],
      {
        signals: [
          'at 8 p.m. yesterday, this time last week',
          'while, when (phải phân tích ngữ cảnh)',
        ],
      },
    ),
    s(
      'past-perfect',
      'Past Perfect',
      'Quá khứ hoàn thành',
      'Đặt một sự kiện/trạng thái trước một mốc quá khứ khác; người nói nhìn ngược lại từ mốc đó.',
      ['(+): S + had + V3', '(−): S + had not + V3', '(?): Had + S + V3?'],
      [
        'Dùng để làm rõ hành động nào trước, nhất là khi câu kể không theo thứ tự thời gian. Mốc sau có thể là một câu quá khứ đơn hoặc một thời điểm quá khứ.',
        'Không cần quá khứ hoàn thành cho mọi hành động xảy ra trước; khi before/after và ngữ cảnh đã rõ, quá khứ đơn có thể đủ.',
      ],
      [
        ex(
          'The lesson had started before I arrived.',
          'Tiết học đã bắt đầu trước khi tôi tới.',
          'had started',
        ),
        ex(
          'By noon, she had finished all the reports.',
          'Đến trưa, cô ấy đã làm xong mọi báo cáo.',
          'had finished',
        ),
      ],
      [
        'Had + V3 không chia theo ngôi. Tránh dùng khi chỉ kể một sự kiện quá khứ không có mốc quá khứ sau nó.',
      ],
      [
        err(
          'Before we arrived, the train has left.',
          'Before we arrived, the train had left.',
          'Mốc tham chiếu ở quá khứ nên dùng had left.',
        ),
      ],
      { signals: ['by the time + past clause', 'before/after/already (tùy quan hệ trước–sau)'] },
    ),
    s(
      'past-perfect-continuous',
      'Past Perfect Continuous',
      'Quá khứ hoàn thành tiếp diễn',
      'Nhấn mạnh quá trình đã kéo dài đến hoặc gần một mốc quá khứ; thường giải thích nguyên nhân của một trạng thái ở mốc đó.',
      [
        '(+): S + had been + V-ing',
        '(−): S + had not been + V-ing',
        '(?): Had + S + been + V-ing?',
      ],
      [
        'So với past perfect simple, dạng tiếp diễn tập trung thời lượng/hoạt động; dạng đơn tập trung hoàn tất hoặc số lượng.',
        'Hoạt động có thể tiếp diễn đến mốc hoặc vừa dừng trước mốc; không nhất thiết vẫn tiếp tục sau mốc đó.',
      ],
      [
        ex(
          'She had been studying for an hour when I called.',
          'Cô ấy đã học được một giờ khi tôi gọi.',
          'had been studying',
        ),
        ex(
          'The ground was wet because it had been raining.',
          'Mặt đất ướt vì trước đó trời mưa liên tục.',
          'had been raining',
        ),
      ],
      [
        'Với động từ trạng thái như know, thường dùng had known. Nếu nói đã hoàn thành ba bài, dùng had completed three exercises.',
      ],
      [
        err(
          'He had been known her for years.',
          'He had known her for years.',
          'Know ở nghĩa quen biết không thường dùng tiếp diễn.',
        ),
      ],
      { signals: ['for/since + mốc quá khứ tham chiếu', 'before, when (tùy ngữ cảnh)'] },
    ),
    s(
      'future-simple',
      'Future Simple',
      'Tương lai với will',
      'Will + V1 thường dùng cho dự đoán, quyết định ngay lúc nói, lời hứa, đề nghị và sự sẵn lòng. Nó là một cách nói tương lai, không thay thế mọi cấu trúc tương lai khác.',
      [
        '(+): S + will + V1',
        '(−): S + will not / won’t + V1',
        '(?): Will + S + V1?',
        'Be: S + will be + complement',
      ],
      [
        'Quyết định tức thời: I will answer the phone. Dự đoán thường dựa vào đánh giá của người nói; be going to có thể nhấn dấu hiệu hiện tại hoặc ý định đã có.',
        'Không dùng will mặc định sau if/when trong mệnh đề điều kiện/thời gian chỉ tương lai thông thường.',
      ],
      [
        ex('I think the test will be fair.', 'Tôi nghĩ bài kiểm tra sẽ công bằng.', 'will be'),
        ex('You look busy. I will help you.', 'Bạn có vẻ bận. Tôi sẽ giúp bạn.', 'will help'),
      ],
      [
        'Will sau if vẫn có thể xuất hiện khi diễn tả sự sẵn lòng hoặc sắc thái khác, nên không coi là tuyệt đối cấm. Shall I/we thường gặp khi đề nghị hoặc xin ý kiến.',
      ],
      [err('She will studies tomorrow.', 'She will study tomorrow.', 'Sau will dùng V1.')],
      {
        signals: [
          'I think, probably, perhaps',
          'tomorrow, next week (không tự quyết định cách diễn đạt tương lai)',
        ],
      },
    ),
    s(
      'future-continuous',
      'Future Continuous',
      'Tương lai tiếp diễn',
      'Nhìn một hoạt động như đang diễn ra tại một mốc tương lai; cũng có thể nói về diễn tiến đã dự kiến hoặc hỏi lịch sự về kế hoạch.',
      ['(+): S + will be + V-ing', '(−): S + will not be + V-ing', '(?): Will + S + be + V-ing?'],
      [
        'Mốc tương lai nằm trong khoảng diễn ra của hành động: this time tomorrow.',
        'Dùng Will you be using this room? để hỏi về hoạt động dự kiến, thường nhẹ hơn việc yêu cầu một quyết định.',
      ],
      [
        ex(
          'At nine tomorrow, we will be taking the exam.',
          'Lúc chín giờ ngày mai chúng tôi sẽ đang thi.',
          'will be taking',
        ),
        ex(
          'Will you be using this desk this afternoon?',
          'Chiều nay bạn có dùng bàn này không?',
          'Will you be using',
        ),
      ],
      ['Không nhầm với will + V1 chỉ dự đoán/sự kiện; tiếp diễn đặt góc nhìn vào giữa hoạt động.'],
      [
        err(
          'We will sitting here at noon.',
          'We will be sitting here at noon.',
          'Tiếp diễn cần be trước V-ing.',
        ),
      ],
      { signals: ['at this time tomorrow', 'at + giờ tương lai; when + present clause'] },
    ),
    s(
      'future-perfect',
      'Future Perfect',
      'Tương lai hoàn thành',
      'Nhìn một hành động như đã hoàn tất trước hoặc đến một mốc tương lai. Mốc có thể là thời gian hoặc một mệnh đề.',
      ['(+): S + will have + V3', '(−): S + will not have + V3', '(?): Will + S + have + V3?'],
      [
        'By Friday nghĩa là không muộn hơn thứ Sáu; future perfect nhấn kết quả dự kiến đạt trước mốc.',
        'Mệnh đề thời gian by the time thường dùng hiện tại đơn khi nói tương lai: by the time she arrives.',
      ],
      [
        ex(
          'By June, I will have completed the course.',
          'Đến tháng Sáu tôi sẽ hoàn thành khóa học.',
          'will have completed',
        ),
        ex(
          'Will you have finished before the library closes?',
          'Bạn sẽ làm xong trước khi thư viện đóng cửa chứ?',
          'Will you have finished',
        ),
      ],
      ['By khác until: by đặt hạn hoàn tất; until diễn tả kéo dài đến mốc.'],
      [
        err(
          'By tomorrow, she will have finish.',
          'By tomorrow, she will have finished.',
          'Sau have trong thể hoàn thành dùng V3.',
        ),
      ],
      { signals: ['by, by the time', 'before + mốc tương lai'] },
    ),
    s(
      'future-perfect-continuous',
      'Future Perfect Continuous',
      'Tương lai hoàn thành tiếp diễn',
      'Nhìn ngược từ một mốc tương lai để nhấn khoảng thời gian hoạt động đã kéo dài đến mốc đó. Dạng này thường dùng khi thời lượng là thông tin chính.',
      [
        '(+): S + will have been + V-ing',
        '(−): S + will not have been + V-ing',
        '(?): Will + S + have been + V-ing?',
      ],
      [
        'Kết hợp thời lượng for với mốc tương lai by: không chỉ dự đoán hành động đang diễn ra, mà còn tính nó đã kéo dài bao lâu đến lúc đó.',
        'Phân biệt will be studying (đang học ở mốc) và will have been studying (đã học được bao lâu tính đến mốc).',
      ],
      [
        ex(
          'By August, she will have been teaching here for five years.',
          'Đến tháng Tám cô ấy sẽ dạy ở đây được năm năm.',
          'will have been teaching',
        ),
        ex(
          'At ten, we will have been waiting for two hours.',
          'Đến mười giờ chúng tôi sẽ chờ được hai giờ.',
          'will have been waiting',
        ),
      ],
      [
        'Không dùng với các động từ trạng thái theo cách tiếp diễn thông thường; will have known phù hợp hơn will have been knowing.',
      ],
      [
        err(
          'By May, I will have being working here for a year.',
          'By May, I will have been working here for a year.',
          'Chuỗi đúng là will + have + been + V-ing.',
        ),
      ],
      { signals: ['for + thời lượng + by + mốc tương lai'] },
    ),
    s(
      'future-alternatives',
      'Going to, arrangements and timetables',
      'Những cách nói tương lai khác',
      'Tiếng Anh diễn đạt tương lai bằng nhiều cấu trúc khác nhau theo ý định, dấu hiệu, lịch trình và mức độ sắp xếp.',
      [
        'S + am/is/are going to + V1',
        'S + am/is/are + V-ing + future time',
        'S + V1(s/es) + timetable time',
      ],
      [
        'Be going to thường dùng cho ý định đã có hoặc dự đoán dựa trên dấu hiệu hiện tại. Present continuous thường nói kế hoạch đã sắp xếp, nhất là có người/thời gian/địa điểm cụ thể.',
        'Present simple nói lịch trình chính thức như chuyến tàu/giờ học. Không chọn cấu trúc chỉ vì có tomorrow.',
      ],
      [
        ex(
          'Look at those clouds. It is going to rain.',
          'Nhìn những đám mây kia. Trời sắp mưa.',
          'is going to rain',
        ),
        ex(
          'The train leaves at seven, and I am meeting Mai at the station.',
          'Tàu khởi hành lúc bảy giờ, và tôi đã hẹn gặp Mai ở ga.',
          'leaves at seven',
        ),
      ],
      [
        'Không lược be trong be going to. Khi diễn tả tương lai trong mệnh đề thời gian, thường dùng hiện tại, không mặc định will.',
      ],
      [
        err(
          'I going to review tonight.',
          'I am going to review tonight.',
          'Be going to cần động từ be đã chia.',
        ),
      ],
    ),
    s(
      'time-context',
      'Since, for, when, while and stative verbs',
      'Dấu thời gian và trạng thái',
      'Since xác định điểm bắt đầu; for xác định thời lượng. When/while nối hai diễn biến; by the time đặt mốc tham chiếu. Động từ trạng thái thường tránh tiếp diễn ở nghĩa trạng thái.',
      [
        'since + điểm bắt đầu; for + khoảng thời gian',
        'while + clause; during + noun phrase',
        'by the time + clause',
      ],
      [
        'Since 2020 khác for six years. For không tự buộc phải dùng hoàn thành: I lived there for a year vẫn đúng nếu giai đoạn đã kết thúc.',
        'Know, own, belong, need, believe thường ở thể đơn; think/have/taste/see có thể dùng tiếp diễn khi chuyển sang nghĩa hoạt động.',
      ],
      [
        ex(
          'I have lived here since 2020, but I lived in Hue for a year before that.',
          'Tôi sống ở đây từ 2020, nhưng trước đó đã sống ở Huế một năm.',
          'since 2020',
        ),
        ex(
          'I think this tastes good. The chef is tasting the soup.',
          'Tôi nghĩ món này ngon. Đầu bếp đang nếm súp.',
          'is tasting',
          'Tastes chỉ trạng thái; is tasting là hành động thử vị.',
        ),
      ],
      [
        'Tránh quy tắc máy móc “có since là hoàn thành” hoặc “mọi stative verb không bao giờ tiếp diễn”; nghĩa cụ thể rất quan trọng.',
      ],
      [
        err(
          'She has lived here since three years.',
          'She has lived here for three years.',
          'Three years là thời lượng, cần for.',
        ),
      ],
    ),
    s(
      'irregular-verbs',
      'Common irregular verbs',
      'Động từ bất quy tắc thông dụng',
      'Động từ bất quy tắc không theo mẫu -ed thống nhất. V2 dùng cho quá khứ đơn khẳng định; V3 dùng trong hoàn thành hoặc bị động, vì vậy không được coi hai cột luôn giống nhau.',
      ['past simple → V2', 'perfect → have/has/had + V3', 'passive → be + V3'],
      [
        'Học theo nhóm âm/dạng như sing–sang–sung và buy–bought–bought, kèm câu ví dụ để phân biệt V2/V3.',
        'Read giữ cùng cách viết nhưng V1 phát âm /riːd/, V2/V3 /red/. Lie (nằm) là lie–lay–lain, khác lie–lied–lied (nói dối).',
      ],
      [
        ex(
          'She wrote a note and has written three emails.',
          'Cô ấy viết một ghi chú và đã viết ba email.',
          'has written',
        ),
        ex(
          'The book was taken, but nobody knew who took it.',
          'Quyển sách bị lấy đi nhưng không ai biết ai đã lấy.',
          'was taken',
        ),
      ],
      [
        'Got/gotten có khác biệt phương ngữ và nghĩa; learned/learnt đều tồn tại. Danh sách này là các động từ thông dụng, không phải toàn bộ mọi động từ bất quy tắc.',
      ],
      [err('I have went home.', 'I have gone home.', 'Sau have cần V3 gone, không dùng V2 went.')],
      {
        table: {
          headers: ['V1', 'V2', 'V3', 'Nghĩa'],
          rows: [
            ['be', 'was/were', 'been', 'thì/là/ở'],
            ['become', 'became', 'become', 'trở thành'],
            ['begin', 'began', 'begun', 'bắt đầu'],
            ['break', 'broke', 'broken', 'làm vỡ'],
            ['bring', 'brought', 'brought', 'mang đến'],
            ['build', 'built', 'built', 'xây dựng'],
            ['buy', 'bought', 'bought', 'mua'],
            ['catch', 'caught', 'caught', 'bắt'],
            ['choose', 'chose', 'chosen', 'chọn'],
            ['come', 'came', 'come', 'đến'],
            ['cost', 'cost', 'cost', 'có giá'],
            ['cut', 'cut', 'cut', 'cắt'],
            ['do', 'did', 'done', 'làm'],
            ['draw', 'drew', 'drawn', 'vẽ'],
            ['drink', 'drank', 'drunk', 'uống'],
            ['drive', 'drove', 'driven', 'lái xe'],
            ['eat', 'ate', 'eaten', 'ăn'],
            ['fall', 'fell', 'fallen', 'rơi'],
            ['feel', 'felt', 'felt', 'cảm thấy'],
            ['find', 'found', 'found', 'tìm thấy'],
            ['fly', 'flew', 'flown', 'bay'],
            ['forget', 'forgot', 'forgotten', 'quên'],
            ['get', 'got', 'got/gotten', 'nhận/được'],
            ['give', 'gave', 'given', 'cho'],
            ['go', 'went', 'gone', 'đi'],
            ['grow', 'grew', 'grown', 'lớn lên'],
            ['have', 'had', 'had', 'có'],
            ['hear', 'heard', 'heard', 'nghe'],
            ['hold', 'held', 'held', 'cầm/giữ'],
            ['keep', 'kept', 'kept', 'giữ'],
            ['know', 'knew', 'known', 'biết'],
            ['leave', 'left', 'left', 'rời đi'],
            ['lend', 'lent', 'lent', 'cho mượn'],
            ['lose', 'lost', 'lost', 'mất'],
            ['make', 'made', 'made', 'làm/tạo'],
            ['meet', 'met', 'met', 'gặp'],
            ['pay', 'paid', 'paid', 'trả tiền'],
            ['put', 'put', 'put', 'đặt'],
            ['read', 'read', 'read', 'đọc'],
            ['ride', 'rode', 'ridden', 'cưỡi/đi xe'],
            ['ring', 'rang', 'rung', 'reo'],
            ['rise', 'rose', 'risen', 'mọc/tăng'],
            ['run', 'ran', 'run', 'chạy'],
            ['say', 'said', 'said', 'nói'],
            ['see', 'saw', 'seen', 'thấy'],
            ['sell', 'sold', 'sold', 'bán'],
            ['send', 'sent', 'sent', 'gửi'],
            ['set', 'set', 'set', 'đặt/thiết lập'],
            ['sit', 'sat', 'sat', 'ngồi'],
            ['sleep', 'slept', 'slept', 'ngủ'],
            ['speak', 'spoke', 'spoken', 'nói'],
            ['spend', 'spent', 'spent', 'dành/tiêu'],
            ['stand', 'stood', 'stood', 'đứng'],
            ['swim', 'swam', 'swum', 'bơi'],
            ['take', 'took', 'taken', 'lấy'],
            ['teach', 'taught', 'taught', 'dạy'],
            ['tell', 'told', 'told', 'kể/bảo'],
            ['think', 'thought', 'thought', 'nghĩ'],
            ['understand', 'understood', 'understood', 'hiểu'],
            ['wear', 'wore', 'worn', 'mặc'],
            ['win', 'won', 'won', 'thắng'],
            ['write', 'wrote', 'written', 'viết'],
          ],
        },
      },
    ),
  ]),
  c('agreement', 'Subject–Verb Agreement', 'Hòa hợp chủ ngữ và động từ', [
    s(
      'agreement-head',
      'Head nouns and agreement',
      'Tìm chủ ngữ chính',
      'Động từ hòa hợp với chủ ngữ chính, không nhất thiết với danh từ gần nó nhất. Các cụm bổ nghĩa xen giữa không đổi số của chủ ngữ.',
      [
        'singular S + singular V; plural S + plural V',
        'S + as well as / together with + NP → V theo S',
        'one of + plural N + singular V',
      ],
      [
        'Each/every/everyone/someone/nobody thường dùng động từ số ít. Both A and B thường là số nhiều; một cụm chỉ một đơn vị/ý niệm thống nhất có thể dùng số ít.',
        'Gerund hoặc một mệnh đề làm chủ ngữ thường được xem là số ít: Reading helps; What he said was surprising.',
      ],
      [
        ex(
          'The list of topics is on the desk.',
          'Danh sách các chủ đề ở trên bàn.',
          'list of topics is',
        ),
        ex(
          'Mai, together with her friends, is preparing a presentation.',
          'Mai cùng các bạn đang chuẩn bị bài thuyết trình.',
          'is preparing',
        ),
      ],
      ['Không đổi động từ thành số nhiều chỉ vì đứng gần friends trong cụm together with.'],
      [
        err(
          'Each of the students have a card.',
          'Each of the students has a card.',
          'Each là từ trung tâm số ít.',
        ),
      ],
    ),
    s(
      'agreement-coordination',
      'Either, neither and paired subjects',
      'Chủ ngữ lựa chọn và cặp tương liên',
      'Với either...or, neither...nor và not only...but also, động từ thường hòa hợp với phần chủ ngữ gần nhất. Khi hai phần khác ngôi/số gây khó đọc, nên viết lại.',
      [
        'either A or B + V theo B',
        'neither A nor B + V theo B',
        'not only A but also B + V theo B',
      ],
      [
        'Đặt danh từ số nhiều gần động từ nếu cần làm câu tự nhiên hơn, hoặc dùng một cách diễn đạt khác.',
        'A number of students là nhiều người nên are; the number of students nói con số nên is.',
      ],
      [
        ex(
          'Neither the teacher nor the students are ready.',
          'Cả giáo viên lẫn sinh viên đều chưa sẵn sàng.',
          'students are',
        ),
        ex(
          'The number of applications is growing.',
          'Số đơn đăng ký đang tăng.',
          'number of applications is',
        ),
      ],
      ['Trong phát ngôn tự nhiên có biến thể hòa hợp theo nghĩa; bài viết cần rõ và nhất quán.'],
      [
        err(
          'A number of students is absent.',
          'A number of students are absent.',
          'A number of nghĩa một số/nhiều sinh viên.',
        ),
      ],
    ),
    s(
      'agreement-special',
      'Collectives, quantities and special nouns',
      'Tập hợp, số đo và danh từ đặc biệt',
      'Một lượng tiền/thời gian/khoảng cách được xem như một đơn vị thường dùng số ít. Phần trăm/phân số thường chia theo danh từ mà chúng nói tới.',
      [
        'a quantity as one unit + singular V',
        'fraction / percentage of + N → V theo N',
        'there is + singular/uncountable N; there are + plural N',
      ],
      [
        'News, mathematics thường số ít; police, people thường số nhiều. A pair of lấy động từ theo pair.',
        'Danh từ tập hợp có thể lấy số ít khi nhìn cả nhóm như đơn vị, hoặc số nhiều khi nhấn các thành viên (đặc biệt Anh–Anh). Không gắn một dạng duy nhất cho mọi ngữ cảnh.',
      ],
      [
        ex(
          'Ten kilometres is a long distance to walk.',
          'Mười kilômét là một quãng đường dài để đi bộ.',
          'is a long distance',
        ),
        ex(
          'Half of the water is gone, but half of the bottles are full.',
          'Một nửa nước đã hết, nhưng một nửa số chai vẫn đầy.',
          'bottles are full',
        ),
      ],
      [
        'Trong giao tiếp there’s + plural xuất hiện, nhưng bài viết trang trọng thường dùng there are.',
      ],
      [
        err(
          'The police is investigating.',
          'The police are investigating.',
          'Police thường dùng với động từ số nhiều.',
        ),
      ],
    ),
  ]),
  c('modals', 'Modal Verbs', 'Động từ khuyết thiếu', [
    s(
      'modal-forms',
      'Forms, ability and permission',
      'Dạng thức, khả năng và cho phép',
      'Các modal cốt lõi không thêm -s và nhận động từ nguyên mẫu không to. Can/could có thể nói khả năng hoặc xin phép; may/might nói khả năng xảy ra, may còn xin/cho phép.',
      ['S + modal + V1', 'S + modal + not + V1', 'Modal + S + V1?', 'be able to + V1'],
      [
        'Can thường nói khả năng hiện tại; could có thể chỉ khả năng chung quá khứ hoặc cách nói lịch sự. Một thành công cụ thể trong quá khứ thường dùng was/were able to hoặc managed to.',
        'Be able to có thể theo will/have để thể hiện các thì mà can không có: will be able to.',
      ],
      [
        ex(
          'She can explain the rule clearly.',
          'Cô ấy có thể giải thích quy tắc rõ ràng.',
          'can explain',
        ),
        ex(
          'We were able to finish before the deadline.',
          'Chúng tôi đã làm xong trước hạn.',
          'were able to finish',
        ),
      ],
      [
        'Could có thể dùng cho một lần cảm nhận/nhận thức quá khứ với see, hear, understand. Không xếp mức chắc chắn của may/might thành phần trăm cố định.',
      ],
      [
        err(
          'She cans to swim.',
          'She can swim.',
          'Can không thêm -s và không nhận to trước động từ.',
        ),
      ],
    ),
    s(
      'obligation-advice',
      'Must, have to, should and need',
      'Nghĩa vụ, lời khuyên và không cần thiết',
      'Must/have to nói sự cần thiết; should/ought to thường là lời khuyên hoặc điều được mong đợi. Mustn’t là cấm, còn don’t have to/needn’t là không cần.',
      [
        'must / should / ought to / had better + V1 (ought có to)',
        'have to / has to / had to + V1',
        'must not ≠ do not have to',
        'needn’t + V1; don’t need to + V1',
      ],
      [
        'Had better đưa lời khuyên mạnh trong tình huống cụ thể, thường ngụ ý hậu quả nếu không làm; phủ định had better not.',
        'Must dùng cho nghĩa vụ hiện tại/tương lai theo ngữ cảnh; để tường thuật nghĩa vụ quá khứ thường dùng had to. Need có thể là động từ thường hoặc modal trong một số cách dùng.',
      ],
      [
        ex(
          'You must not use your phone during the test.',
          'Bạn không được dùng điện thoại khi thi.',
          'must not',
        ),
        ex(
          'You do not have to print the notes; a digital copy is enough.',
          'Bạn không cần in ghi chú; bản điện tử là đủ.',
          'do not have to',
        ),
      ],
      [
        'Will/would còn diễn tả sự sẵn lòng, yêu cầu lịch sự và thói quen quá khứ. Shall I/we thường hỏi đề nghị/ý kiến; không cần dùng shall cho mọi tương lai ngôi I/we.',
      ],
      [
        err(
          'You mustn’t bring water; it is optional.',
          'You don’t have to bring water; it is optional.',
          'Nếu việc đó tùy chọn, nghĩa là không cần chứ không phải bị cấm.',
        ),
      ],
      {
        table: {
          headers: ['Cụm', 'Ý chính'],
          rows: [
            ['must / have to', 'cần/phải'],
            ['mustn’t', 'cấm'],
            ['don’t have to / needn’t', 'không bắt buộc'],
            ['should / ought to', 'nên / kỳ vọng'],
            ['had better', 'nên làm trong tình huống cụ thể'],
            ['may / might / could', 'khả năng xảy ra'],
          ],
        },
      },
    ),
    s(
      'deduction-perfect',
      'Deduction and modal perfect',
      'Suy đoán và đánh giá quá khứ',
      'Modal + have + V3 nói suy đoán hoặc đánh giá một sự kiện trước thời điểm đang xét. Không phải mọi modal perfect đều là một sự kiện đã thật sự xảy ra.',
      [
        'must have + V3 = suy đoán chắc về quá khứ',
        'may/might/could have + V3 = có thể đã',
        'can’t/couldn’t have + V3 = không thể đã',
        'should have + V3 = lẽ ra nên; needn’t have + V3 = đã làm nhưng không cần',
      ],
      [
        'Should have thường nhìn lại điều lý tưởng không được thực hiện hoặc một kỳ vọng; ngữ cảnh quyết định. Could have có thể nói khả năng đã có nhưng không tận dụng.',
        'Needn’t have done khẳng định đã làm nhưng không cần; didn’t need to do chỉ nói không cần và tự nó không luôn cho biết có làm hay không.',
      ],
      [
        ex(
          'She must have left; her bag is gone.',
          'Chắc cô ấy đã đi; túi của cô ấy không còn ở đây.',
          'must have left',
        ),
        ex(
          'You needn’t have printed it; I already have a copy.',
          'Bạn đã không cần in nó; tôi có sẵn một bản rồi.',
          'needn’t have printed',
        ),
      ],
      [
        'Must ở suy đoán không phải mệnh lệnh. Suy đoán phủ định mạnh thường dùng can’t, không dùng mustn’t theo nghĩa “chắc không”.',
      ],
      [
        err(
          'He must has forgotten.',
          'He must have forgotten.',
          'Sau modal dùng have nguyên mẫu, không phải has.',
        ),
      ],
    ),
  ]),
  c('verb-patterns', 'Gerunds & Infinitives', 'Danh động từ và nguyên mẫu', [
    s(
      'ing-infinitive',
      'Verb + -ing or to-infinitive',
      'Động từ theo sau bởi V-ing hoặc to V',
      'Dạng của động từ thứ hai phụ thuộc vào cấu trúc của động từ thứ nhất. Không thể dịch một chữ “để” trong tiếng Việt để chọn to V cho mọi trường hợp.',
      [
        'avoid / enjoy / mind / finish + V-ing',
        'decide / hope / plan / want + to V',
        'not + V-ing; not + to V',
      ],
      [
        'Các động từ thường nhận V-ing: admit, avoid, consider, delay, deny, enjoy, finish, imagine, keep, mind, miss, practise, recommend, risk, suggest.',
        'Các động từ thường nhận to V: afford, agree, arrange, choose, decide, expect, fail, hope, learn, manage, offer, plan, promise, refuse, seem, want, wish.',
      ],
      [
        ex('She avoided driving in the rain.', 'Cô ấy tránh lái xe dưới mưa.', 'avoided driving'),
        ex(
          'They decided to revise together.',
          'Họ quyết định ôn tập cùng nhau.',
          'decided to revise',
        ),
      ],
      [
        'Recommend/suggest thường dùng V-ing hoặc that-clause, không mặc định suggest someone to do. Một số từ chấp nhận hơn một cấu trúc với nghĩa khác.',
      ],
      [
        err(
          'He suggested to meet earlier.',
          'He suggested meeting earlier.',
          'Sau suggest trực tiếp dùng V-ing trong mẫu này.',
        ),
      ],
    ),
    s(
      'object-patterns',
      'Object + infinitive and bare infinitive',
      'Tân ngữ và dạng động từ',
      'Một số động từ nhận tân ngữ trước nguyên mẫu; nhóm khác dùng nguyên mẫu không to. Cần xác định ai thực hiện hành động thứ hai.',
      [
        'advise / allow / ask / encourage / remind / tell + O + to V',
        'let / make + O + V1; help + O + (to) V',
        'see / hear / watch + O + V1 / V-ing',
      ],
      [
        'Advise me to study: me là người sẽ học. Let/make nhận bare infinitive, nhưng khi make chuyển bị động thường có to: was made to wait.',
        'Động từ tri giác + bare infinitive thường nhìn cả hành động; + V-ing nhìn quá trình đang diễn ra.',
      ],
      [
        ex(
          'The tutor reminded us to check the references.',
          'Gia sư nhắc chúng tôi kiểm tra tài liệu tham khảo.',
          'reminded us to check',
        ),
        ex(
          'I saw her crossing the road.',
          'Tôi thấy cô ấy đang băng qua đường.',
          'her crossing',
          'Nhấn hành động đang diễn ra khi nhìn thấy.',
        ),
      ],
      [
        'Allow/advise không có tân ngữ có thể nhận V-ing: allow smoking; với người cụ thể dùng allow someone to smoke.',
      ],
      [
        err(
          'They made us to wait.',
          'They made us wait.',
          'Make chủ động + O + nguyên mẫu không to.',
        ),
      ],
    ),
    s(
      'meaning-changes',
      'Remember, forget, stop, try and more',
      'Đổi nghĩa khi đổi dạng',
      'Một số động từ chấp nhận V-ing và to V nhưng cách nhìn thay đổi. Phân biệt nghĩa trước khi chọn hình thức.',
      [
        'remember / forget + to V = nhớ/quên việc cần làm',
        'remember / forget + V-ing = nhớ/quên trải nghiệm đã xảy ra',
        'stop + V-ing = ngừng việc; stop + to V = dừng để làm việc khác',
      ],
      [
        'Try to V là nỗ lực đạt mục tiêu; try V-ing là thử một giải pháp. Regret V-ing là hối tiếc việc trước; regret to inform là cách báo tin không vui.',
        'Mean to V là có ý định; mean V-ing là đồng nghĩa/bao hàm. Go on V-ing là tiếp tục cùng việc; go on to V là chuyển sang việc tiếp theo.',
      ],
      [
        ex(
          'Remember to save before closing the file.',
          'Nhớ lưu trước khi đóng file.',
          'Remember to save',
        ),
        ex(
          'I remember saving the file yesterday.',
          'Tôi nhớ đã lưu file hôm qua.',
          'remember saving',
        ),
        ex(
          'We stopped to buy water, then stopped talking.',
          'Chúng tôi dừng để mua nước, rồi ngừng nói chuyện.',
          'stopped to buy',
        ),
      ],
      [
        'Begin/start/continue thường chấp nhận cả hai với ít khác biệt; like/love/hate có thể đổi góc nhìn. Không coi mọi cặp đều có quy tắc đổi nghĩa giống nhau.',
      ],
      [
        err(
          'I tried restarting it, but the button was broken so I never managed to restart.',
          'I tried to restart it, but the button was broken so I never managed to restart.',
          'Nếu nỗ lực nhưng chưa làm được hành động, try to restart phù hợp hơn ý thử giải pháp đã thực hiện.',
        ),
      ],
      {
        table: {
          headers: ['Động từ', 'To V', 'V-ing'],
          rows: [
            ['try', 'cố gắng', 'thử giải pháp'],
            ['regret', 'báo tin đáng tiếc', 'hối tiếc việc đã làm'],
            ['mean', 'có ý định', 'bao hàm'],
            ['go on', 'chuyển sang việc tiếp', 'tiếp tục cùng việc'],
          ],
        },
      },
    ),
    s(
      'preposition-used-to',
      'Prepositions, used to and special patterns',
      'Sau giới từ và cấu trúc đặc biệt',
      'Sau giới từ, nếu dùng một động từ để chỉ hoạt động, thường dùng V-ing. To có thể là dấu nguyên mẫu hoặc giới từ, nên cần xem toàn bộ cụm.',
      [
        'preposition + V-ing',
        'used to + V1 = từng thường làm',
        'be/get used to + N / V-ing = quen/dần quen',
        'look forward to + N / V-ing',
      ],
      [
        'Used to nói thói quen/trạng thái quá khứ nay đã khác; be used to nói đang quen, get used to nói quá trình thích nghi.',
        'Các cấu trúc thông dụng: It is no use/good V-ing; cannot help V-ing; have difficulty (in) V-ing; be worth V-ing; spend time V-ing; How about V-ing?',
      ],
      [
        ex(
          'I used to study at night, but now I study in the morning.',
          'Tôi từng học ban đêm nhưng giờ học buổi sáng.',
          'used to study',
        ),
        ex(
          'She is getting used to studying online.',
          'Cô ấy đang dần quen việc học trực tuyến.',
          'getting used to studying',
        ),
      ],
      [
        'Look forward to meeting: to là giới từ. Câu hỏi với used to thường là Did you use to...?; phủ định didn’t use to trong chuẩn bài học.',
      ],
      [
        err(
          'I look forward to meet you.',
          'I look forward to meeting you.',
          'To trong look forward to là giới từ nên nhận V-ing.',
        ),
      ],
    ),
  ]),
  c('phrasal-verbs', 'Phrasal Verbs', 'Cụm động từ', [
    s(
      'phrasal-structure',
      'Meaning, separation and pronouns',
      'Nghĩa và vị trí tân ngữ',
      'Phrasal verbs kết hợp động từ với tiểu từ để tạo nghĩa có thể khác tổng nghĩa từng phần. Một số tách được với tân ngữ danh từ; một số không tách được hoặc không cần tân ngữ.',
      [
        'separable: V + N + particle / V + particle + N',
        'pronoun object: V + pronoun + particle',
        'inseparable: V + particle/preposition + object',
      ],
      [
        'Với turn off: turn off the light / turn the light off đều được, nhưng đại từ phải ở giữa: turn it off. Look after không tách: look after her.',
        'Một số cụm ba từ như put up with luôn giữ cả cụm trước tân ngữ. Phải học nghĩa, khả năng tách và ví dụ cùng nhau.',
      ],
      [
        ex(
          'Please turn the music down. Please turn it down.',
          'Hãy vặn nhỏ nhạc. Hãy vặn nhỏ nó.',
          'turn it down',
        ),
        ex('She looks after her younger brother.', 'Cô ấy chăm em trai.', 'looks after'),
      ],
      [
        'Không phải mọi verb + preposition đều có nghĩa thành ngữ. Cùng một cụm có thể có nhiều nghĩa và cấu trúc tân ngữ khác nhau.',
      ],
      [
        err(
          'Please turn off it.',
          'Please turn it off.',
          'Đại từ tân ngữ phải nằm giữa ở cụm tách được này.',
        ),
      ],
    ),
    s(
      'phrasal-common',
      'Common verb families',
      'Các nhóm cụm thông dụng',
      'Các nhóm dưới đây cung cấp cụm thường gặp để đọc và học thực tế. Nghĩa ghi trong bảng là nghĩa đang minh họa, không phải mọi nghĩa có trong từ điển.',
      [
        'learn the whole phrase + meaning + object pattern',
        'particle changes meaning: turn on / turn down / turn into',
      ],
      [
        'Get, take, put, look, turn, give, bring, come, go, make, run và break đều có nhiều cụm thông dụng. Không đoán nghĩa hoàn toàn từ tiểu từ.',
        'Dùng ví dụ để nhận biết ngữ cảnh; với cụm nhiều nghĩa, kiểm tra tân ngữ và chủ đề câu.',
      ],
      [
        ex(
          'She turned down the offer but did not give up her goal.',
          'Cô ấy từ chối đề nghị nhưng không từ bỏ mục tiêu.',
          'turned down',
        ),
        ex(
          'We ran out of paper and had to put off the meeting.',
          'Chúng tôi hết giấy và phải hoãn cuộc họp.',
          'ran out of',
        ),
      ],
      ['Bảng ghi “tách” chỉ cho nghĩa đang nêu; nếu đổi nghĩa có thể đổi cách dùng.'],
      [
        err(
          'She looks her brother after.',
          'She looks after her brother.',
          'Look after không tách trong nghĩa chăm sóc.',
        ),
      ],
      {
        table: {
          headers: ['Cụm', 'Nghĩa minh họa', 'Cách dùng / ví dụ'],
          rows: [
            ['get up / get over', 'thức dậy / vượt qua', 'get up early; get over an illness'],
            ['get along with', 'hòa thuận', 'get along with classmates'],
            ['take off', 'cất cánh; cởi bỏ', 'the plane takes off; take it off'],
            [
              'take after / take up',
              'giống người thân / bắt đầu sở thích',
              'take after her mother; take up painting',
            ],
            ['put off / put on', 'hoãn / mặc vào', 'put it off; put on a coat'],
            ['put up with', 'chịu đựng', 'put up with noise'],
            ['look up / look for', 'tra cứu / tìm kiếm', 'look it up; look for a key'],
            [
              'look after / look forward to',
              'chăm sóc / mong đợi',
              'look after a child; look forward to meeting',
            ],
            ['turn down / turn on', 'từ chối/giảm nhỏ; bật', 'turn it down; turn on the lamp'],
            ['turn into', 'trở thành', 'turn into a problem'],
            ['give up / give back', 'từ bỏ / trả lại', 'give it up; give the book back'],
            [
              'bring up / bring back',
              'đề cập/nuôi dạy; mang lại',
              'bring up a topic; bring it back',
            ],
            [
              'come across / come up with',
              'tình cờ gặp / nghĩ ra',
              'come across a word; come up with an idea',
            ],
            ['go on / go over', 'tiếp tục / xem lại', 'go on working; go over notes'],
            [
              'make up / make out',
              'bịa ra/làm hòa; nhìn/nghe ra',
              'make up a story; make out the writing',
            ],
            ['run out of / run into', 'hết / tình cờ gặp', 'run out of time; run into a friend'],
            [
              'break down / break up',
              'hỏng / tan rã/chia tay',
              'the car broke down; break up a group',
            ],
            [
              'hang up / let down',
              'cúp máy / làm thất vọng',
              'hang up the phone; let someone down',
            ],
            [
              'fall for / watch out for',
              'mắc lừa / cảnh giác',
              'fall for a scam; watch out for danger',
            ],
          ],
        },
      },
    ),
  ]),
];
