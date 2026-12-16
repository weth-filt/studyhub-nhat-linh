import { chapter as c, section as s, ex, err } from '../types';

export const clauses = [
  c('prepositions', 'Prepositions', 'Giới từ', [
    s(
      'time-place',
      'Time, place and direction',
      'Thời gian, nơi chốn và phương hướng',
      'In/on/at tổ chức thời gian và không gian theo cách nhìn khác nhau: khoảng/vùng, bề mặt/ngày, hoặc điểm. Không phải tất cả trường hợp đều dịch trực tiếp từ “ở/vào” trong tiếng Việt.',
      [
        'at + giờ/điểm; on + ngày/bề mặt; in + tháng/năm/vùng',
        'in the east; on the left; at the entrance',
        'in/into; on/onto',
      ],
      [
        'At 6 p.m., on Monday, in June; at night nhưng in the morning. On Monday morning dùng on vì đã xác định ngày.',
        'In/on thường chỉ vị trí; into/onto thường nhấn chuyển động vào/lên. To chỉ hướng đến, toward(s) nhấn hướng di chuyển mà không khẳng định đã đến.',
      ],
      [
        ex(
          'We meet at the library on Friday morning.',
          'Chúng tôi gặp ở thư viện vào sáng thứ Sáu.',
          'on Friday morning',
        ),
        ex(
          'She walked into the room and put the book on the desk.',
          'Cô ấy bước vào phòng và đặt sách lên bàn.',
          'into the room',
        ),
      ],
      [
        'Không dùng giới từ trước last/next/this/every trong các cụm thời gian cơ bản: next week, last Monday. Weekend có khác biệt at the weekend (Anh–Anh) / on the weekend (Anh–Mỹ).',
      ],
      [
        err(
          'See you on next Monday.',
          'See you next Monday.',
          'Next Monday tự làm trạng ngữ thời gian, không cần on.',
        ),
      ],
    ),
    s(
      'time-contrast',
      'Since, for, during, while, by and until',
      'Phân biệt quan hệ thời gian',
      'Since đánh dấu mốc bắt đầu; for khoảng kéo dài; during nhận danh từ chỉ thời gian/sự kiện; while nhận mệnh đề hoặc trong một số trường hợp dạng rút gọn.',
      [
        'since + mốc; for + thời lượng',
        'during + NP; while + S + V',
        'by + hạn hoàn tất; until + mốc kết thúc kéo dài',
      ],
      [
        'By Friday: hoàn tất không muộn hơn thứ Sáu; work until Friday: tiếp tục làm đến thứ Sáu. Trong phủ định, not until diễn tả chưa xảy ra trước mốc.',
        'Không chọn thì chỉ từ since/for; xem mốc quá khứ, hiện tại hoặc tương lai đang được nói đến.',
      ],
      [
        ex(
          'Finish the outline by Tuesday and keep revising until Friday.',
          'Hoàn tất dàn ý trước hạn thứ Ba và tiếp tục ôn đến thứ Sáu.',
          'by Tuesday',
        ),
        ex(
          'I took notes during the talk while my friend recorded it.',
          'Tôi ghi chú trong buổi nói chuyện khi bạn tôi ghi âm.',
          'during the talk',
        ),
      ],
      ['While reading là mệnh đề rút gọn, không phải while + danh từ đơn.'],
      [
        err(
          'During she was speaking, I listened.',
          'While she was speaking, I listened.',
          'Sau during cần cụm danh từ; trước mệnh đề dùng while.',
        ),
      ],
    ),
    s(
      'spatial-collocations',
      'Space, manner and fixed combinations',
      'Không gian, cách thức và kết hợp cố định',
      'Giới từ có thể biểu thị quan hệ hình học, quan hệ giữa các thành viên hoặc cách thực hiện hành động; nhiều kết hợp cần học theo từ.',
      [
        'between + các thực thể riêng biệt; among + trong một nhóm',
        'above/below = vị trí cao/thấp; over/under có thêm nghĩa phủ/qua/dưới',
        'by + phương tiện; with + công cụ',
      ],
      [
        'Between không chỉ dùng cho đúng hai đối tượng khi các bên được xét riêng: negotiations between three countries. Among nhìn các thành viên như một tập.',
        'By bus nhưng in a car/on a bus tùy cách nói; with a pen chỉ công cụ. Above zero và over the bridge thể hiện nghĩa khác nhau.',
      ],
      [
        ex(
          'She divided the tasks among the group members.',
          'Cô ấy chia nhiệm vụ cho các thành viên trong nhóm.',
          'among',
        ),
        ex(
          'I travelled by train and wrote the notes with a pencil.',
          'Tôi đi tàu và viết ghi chú bằng bút chì.',
          'with a pencil',
        ),
      ],
      [
        'Học collocations: depend on, listen to, wait for, belong to; interest in, reason for, solution to; good at, responsible for, afraid of, similar to. Không “sửa” giới từ theo bản dịch.',
      ],
      [
        err(
          'We discussed about the plan.',
          'We discussed the plan.',
          'Discuss thường nhận tân ngữ trực tiếp; có thể dùng a discussion about the plan.',
        ),
      ],
      {
        table: {
          headers: ['Nhóm', 'Kết hợp', 'Nghĩa'],
          rows: [
            ['Verb', 'depend on / listen to / wait for', 'phụ thuộc / nghe / chờ'],
            ['Noun', 'access to / reason for / increase in', 'quyền tiếp cận / lý do / sự tăng'],
            [
              'Adjective',
              'interested in / proud of / worried about',
              'quan tâm / tự hào / lo lắng',
            ],
            ['Fixed phrase', 'on time / in time / by hand', 'đúng giờ / kịp lúc / bằng tay'],
          ],
        },
      },
    ),
  ]),
  c('conjunctions', 'Conjunctions', 'Liên từ và liên kết', [
    s(
      'conjunction-types',
      'Coordination, subordination and pairs',
      'Đẳng lập, phụ thuộc và tương liên',
      'Liên từ đẳng lập nối các đơn vị cùng cấp; liên từ phụ thuộc tạo mệnh đề phụ; liên từ tương liên hoạt động thành cặp.',
      [
        'FANBOYS: for, and, nor, but, or, yet, so',
        'although/because/if/when + S + V',
        'both A and B; either A or B; neither A nor B; not only A but also B',
      ],
      [
        'Hai phần trong một cặp cần song song về dạng: both reading and writing, không ghép reading với to write trong cùng mẫu cơ bản.',
        'Mệnh đề phụ đứng đầu câu thường có dấu phẩy ngăn với mệnh đề chính. Không thêm but sau although hoặc so sau because trong cùng liên kết cơ bản.',
      ],
      [
        ex(
          'She likes both reading and writing.',
          'Cô ấy thích cả đọc lẫn viết.',
          'both reading and writing',
        ),
        ex(
          'Although it was late, we continued working.',
          'Dù đã muộn, chúng tôi vẫn tiếp tục làm.',
          'Although',
        ),
      ],
      [
        'For dùng như liên từ đẳng lập nghĩa là vì thường mang tính giải thích và trang trọng hơn because. Nor có thể đi với đảo trợ động từ: nor did I.',
      ],
      [
        err(
          'Although it rained, but we went out.',
          'Although it rained, we went out.',
          'Không dùng đồng thời although và but để nối cùng hai ý trong cấu trúc này.',
        ),
      ],
    ),
    s(
      'clause-or-phrase',
      'Cause, concession and purpose',
      'Mệnh đề hay cụm từ',
      'Cùng một quan hệ ý nghĩa có thể diễn đạt bằng liên từ + mệnh đề hoặc giới từ + cụm từ. Chọn đúng hình thức bổ ngữ là điểm then chốt khi viết lại câu.',
      [
        'because + S + V; because of + NP / V-ing',
        'although/though/even though + S + V',
        'despite / in spite of + NP / V-ing',
        'so that + S + modal + V1; in order to + V1',
      ],
      [
        'Because nêu lý do; although/despite nêu sự tương phản trái kỳ vọng. Even though thường nhấn mạnh hơn though.',
        'So that diễn tả mục đích với một chủ ngữ riêng; in order to thường có chủ thể hiểu ngầm trùng với chủ ngữ mệnh đề chính.',
      ],
      [
        ex(
          'She left early so that she could catch the bus.',
          'Cô ấy đi sớm để có thể bắt xe buýt.',
          'so that she could',
        ),
        ex(
          'Despite feeling tired, he finished the report.',
          'Dù cảm thấy mệt, anh ấy hoàn thành báo cáo.',
          'Despite feeling tired',
        ),
      ],
      ['Despite the fact that + clause là cấu trúc hợp lệ; despite of không phải dạng chuẩn.'],
      [
        err(
          'Despite he was tired, he worked.',
          'Although he was tired, he worked.',
          'Despite cần cụm từ; có thể đổi thành despite being tired.',
        ),
      ],
    ),
    s(
      'punctuation-condition',
      'Linking adverbs, time and condition',
      'Dấu câu và quan hệ thời gian/điều kiện',
      'However/therefore là trạng từ liên kết, không hoạt động giống but/so. Unless, as soon as và các từ nối khác cũng quy định quan hệ nghĩa, không chỉ điền một khoảng trống.',
      [
        'clause; however/therefore, clause',
        'clause, but/so + clause',
        'unless = if ... not (khi nghĩa phù hợp)',
        'as soon as + time clause',
      ],
      [
        'Dùng dấu chấm hoặc chấm phẩy trước however khi nối hai mệnh đề độc lập; sau nó thường có dấu phẩy.',
        'Trong mệnh đề thời gian nói tương lai, thường dùng hiện tại: I will call as soon as I arrive. Unless cần tránh phủ định thừa và không thay if not trong mọi ngữ cảnh phản thực.',
      ],
      [
        ex(
          'It was raining; therefore, we stayed inside.',
          'Trời đang mưa; vì vậy chúng tôi ở trong nhà.',
          'therefore',
        ),
        ex(
          'I will call you as soon as the class ends.',
          'Tôi sẽ gọi bạn ngay khi tiết học kết thúc.',
          'as soon as the class ends',
        ),
      ],
      [
        'So nối hai mệnh đề khác dấu câu với therefore. In order not to dùng để diễn tả mục đích phủ định.',
      ],
      [
        err(
          'It was late, however we continued.',
          'It was late; however, we continued.',
          'Tránh comma splice với trạng từ liên kết however.',
        ),
      ],
    ),
  ]),
  c('passive', 'Passive Voice', 'Câu bị động', [
    s(
      'passive-basics',
      'Active to passive',
      'Đổi trọng tâm câu',
      'Bị động đưa đối tượng chịu tác động lên vị trí chủ ngữ. Giữ quan hệ thời gian/thể của câu gốc bằng cách chia be; động từ mang nghĩa chính dùng V3.',
      [
        'active: S + V + O',
        'passive: O → S + be (đã chia) + V3 (+ by + agent)',
        'modal passive: modal + be + V3',
      ],
      [
        'Dùng khi người thực hiện không biết, không quan trọng hoặc đã rõ, hoặc khi muốn giữ chủ đề nhất quán. Không bắt buộc thêm by someone trong mọi câu.',
        'Chỉ động từ/cách dùng có tân ngữ phù hợp mới chuyển được theo cách thông thường. Arrive, happen, sleep không tạo bị động kiểu cơ bản.',
      ],
      [
        ex(
          'The students completed the survey. The survey was completed by the students.',
          'Sinh viên hoàn thành khảo sát. Khảo sát đã được sinh viên hoàn thành.',
          'was completed',
        ),
        ex(
          'The answers must be checked before submission.',
          'Đáp án phải được kiểm tra trước khi nộp.',
          'must be checked',
        ),
      ],
      [
        'V3 có thể hoạt động như tính từ; không phải mọi be + V3 đều cần phân tích là hành động bị động.',
      ],
      [
        err(
          'The accident was happened yesterday.',
          'The accident happened yesterday.',
          'Happen là nội động từ trong nghĩa này, không dùng bị động thông thường.',
        ),
      ],
    ),
    s(
      'passive-tenses',
      'Passive forms across tenses',
      'Bảng cấu trúc bị động',
      'Be mang thì/thể, còn V3 giữ nguyên. Các dạng tiếp diễn hoàn thành bị động tuy có thể tạo được về cấu trúc nhưng thường nặng nề, nên ưu tiên cách viết lại tự nhiên.',
      [
        'present: am/is/are + V3; past: was/were + V3',
        'continuous: am/is/are/was/were + being + V3',
        'perfect: have/has/had + been + V3',
        'future: will be + V3; future perfect: will have been + V3',
      ],
      [
        'Chọn cấu trúc thời gian trước rồi thêm bị động: đang được sửa → is being repaired; đã được sửa → has been repaired.',
        'Với hai tân ngữ, có thể đưa người nhận hoặc vật lên đầu tùy động từ và giới từ phù hợp.',
      ],
      [
        ex('The classroom is being cleaned now.', 'Lớp học đang được dọn.', 'is being cleaned'),
        ex(
          'She was given a prize. A prize was given to her.',
          'Cô ấy được trao giải. Một giải thưởng được trao cho cô ấy.',
          'was given',
        ),
      ],
      [
        'Không dùng mọi mẫu hai tân ngữ với mọi động từ: explain the rule to me không tự thành I was explained the rule trong chuẩn thông dụng.',
      ],
      [
        err(
          'The room has cleaned already.',
          'The room has been cleaned already.',
          'Nếu căn phòng được người khác dọn, cần been để tạo bị động hoàn thành.',
        ),
      ],
      {
        table: {
          headers: ['Thì/thể', 'Công thức', 'Ví dụ'],
          rows: [
            ['Present simple', 'am/is/are + V3', 'It is checked.'],
            ['Past simple', 'was/were + V3', 'It was checked.'],
            ['Present continuous', 'am/is/are being + V3', 'It is being checked.'],
            ['Past continuous', 'was/were being + V3', 'It was being checked.'],
            ['Present perfect', 'have/has been + V3', 'It has been checked.'],
            ['Past perfect', 'had been + V3', 'It had been checked.'],
            ['Future simple', 'will be + V3', 'It will be checked.'],
            ['Future perfect', 'will have been + V3', 'It will have been checked.'],
            ['Modal', 'modal + be + V3', 'It should be checked.'],
          ],
        },
      },
    ),
    s(
      'reporting-causative',
      'Reporting, causative and get-passive',
      'Tường thuật bị động và nhờ làm',
      'Các cấu trúc bị động có thể tường thuật một nhận định hoặc diễn tả việc sắp xếp để người khác làm. Get-passive thường dùng trong lời nói, nhất là khi chủ thể bị ảnh hưởng bởi sự việc.',
      [
        'It is said that + clause',
        'S + is said + to V / to have V3',
        'have/get + O + V3',
        'get + V3',
      ],
      [
        'To have V3 thường cho biết hành động được tường thuật xảy ra trước mốc nói. Have my hair cut nghĩa nhờ/để người khác cắt tóc cho, không phải tự cắt.',
        'Have something done cũng có thể nói trải nghiệm ngoài ý muốn: have a wallet stolen. Dùng ngữ cảnh để phân biệt nhờ làm với chịu sự việc.',
      ],
      [
        ex(
          'The building is said to have been a school.',
          'Tòa nhà được cho là từng là một ngôi trường.',
          'to have been',
        ),
        ex(
          'I had my laptop repaired after it got damaged.',
          'Tôi nhờ sửa máy tính sau khi nó bị hỏng.',
          'had my laptop repaired',
        ),
      ],
      ['Get không thay be trong mọi cấu trúc, nhất là các trạng thái trang trọng hoặc cố định.'],
      [
        err(
          'I had repaired my hair.',
          'I had my hair cut.',
          'Để nói nhờ người cắt tóc, dùng have + O + V3 và động từ phù hợp cut.',
        ),
      ],
    ),
  ]),
  c('conditionals', 'Conditional Sentences', 'Câu điều kiện', [
    s(
      'zero-first',
      'Zero and first conditionals',
      'Sự thật và khả năng tương lai',
      'Zero conditional nói quan hệ thường đúng khi điều kiện xảy ra. First conditional nói điều kiện được xem là có thể xảy ra và kết quả tương lai của nó.',
      [
        'zero: If + present simple, present simple',
        'first: If + present simple, will/can/may + V1',
        'If + present simple, imperative',
      ],
      [
        'Đổi vị trí hai mệnh đề không làm đổi logic; khi if-clause đứng trước, thường thêm dấu phẩy. Mệnh đề chính có thể là mệnh lệnh hoặc modal phù hợp, không chỉ will.',
        'Phân biệt tính khái quát với tình huống cụ thể: If you heat ice, it melts / If it rains tonight, we will stay home.',
      ],
      [
        ex('If water freezes, it expands.', 'Nếu nước đóng băng, nó nở ra.', 'If water freezes'),
        ex(
          'If you finish early, you can review your answers.',
          'Nếu làm xong sớm, bạn có thể xem lại đáp án.',
          'you can review',
        ),
      ],
      [
        'Trong điều kiện tương lai thông thường, if-clause không mặc định dùng will. Will có thể xuất hiện với nghĩa sẵn lòng hoặc cố ý.',
      ],
      [
        err(
          'If it will rain, we will stay home.',
          'If it rains, we will stay home.',
          'Với điều kiện tương lai thông thường, dùng hiện tại ở mệnh đề if.',
        ),
      ],
    ),
    s(
      'second-third',
      'Second and third conditionals',
      'Giả định hiện tại và quá khứ',
      'Second conditional hình dung hiện tại/tương lai khác thực tế hoặc ít có khả năng. Third conditional hình dung một quá khứ đã không xảy ra và hệ quả quá khứ của nó.',
      [
        'second: If + past simple, would/could/might + V1',
        'third: If + had + V3, would/could/might have + V3',
        'formal hypothetical be: If I/he/she were ...',
      ],
      [
        'Dạng quá khứ trong loại 2 thường thể hiện khoảng cách với thực tế, không nhất thiết là thời gian quá khứ.',
        'Loại 3 nhìn lại một điều kiện đã không được đáp ứng trong quá khứ. Có thể dùng could/might thay would để điều chỉnh khả năng.',
      ],
      [
        ex(
          'If I had more time, I would join the course.',
          'Nếu có nhiều thời gian hơn, tôi sẽ tham gia khóa học.',
          'would join',
        ),
        ex(
          'If she had left earlier, she would have caught the train.',
          'Nếu cô ấy đi sớm hơn thì đã bắt được tàu.',
          'would have caught',
        ),
      ],
      [
        'Were dùng rộng cho giả định trong văn phong trang trọng; was xuất hiện trong lời nói ở một số chủ ngữ. Không dùng would have ở mệnh đề if cơ bản loại 3.',
      ],
      [
        err(
          'If I would know, I would tell you.',
          'If I knew, I would tell you.',
          'Loại 2 cơ bản dùng quá khứ đơn ở mệnh đề if.',
        ),
      ],
      {
        table: {
          headers: ['Loại', 'Điều kiện', 'Kết quả', 'Ý nghĩa'],
          rows: [
            ['0', 'present', 'present', 'thường đúng'],
            ['1', 'present', 'will + V1', 'có thể ở tương lai'],
            ['2', 'past', 'would + V1', 'giả định hiện tại/tương lai'],
            ['3', 'had + V3', 'would have + V3', 'giả định quá khứ'],
          ],
        },
      },
    ),
    s(
      'mixed-alternatives',
      'Mixed conditionals and alternatives',
      'Hỗn hợp và từ nối khác',
      'Điều kiện và kết quả không nhất thiết cùng thời gian. Mixed conditionals kết hợp các mốc khi quan hệ nhân quả yêu cầu như vậy.',
      [
        'past condition → present result: If + had V3, would + V1',
        'present state → past result: If + past, would have + V3',
        'unless / provided that / as long as + clause',
        'in case + clause = phòng khi',
      ],
      [
        'Unless thường là if not khi nghĩa tương đương. Provided that/as long as đặt điều kiện được đáp ứng; in case nói biện pháp dự phòng chứ không hẳn điều kiện để hành động.',
        'Take an umbrella in case it rains nghĩa mang theo ngay để phòng mưa; take one if it rains nghĩa điều kiện quyết định hành động.',
      ],
      [
        ex(
          'If I had studied medicine, I would be a doctor now.',
          'Nếu trước đây học y, giờ tôi đã là bác sĩ.',
          'would be a doctor now',
        ),
        ex(
          'If I were more organised, I would not have missed the deadline.',
          'Nếu tôi có tính tổ chức hơn thì đã không lỡ hạn.',
          'would not have missed',
        ),
      ],
      ['Không trộn công thức ngẫu nhiên; phải giải thích rõ mốc điều kiện và mốc kết quả.'],
      [
        err(
          'Take a coat unless it gets cold, to be prepared for cold weather.',
          'Take a coat in case it gets cold.',
          'Ý phòng khi cần in case, không phải unless mang nghĩa trừ khi.',
        ),
      ],
    ),
    s(
      'conditional-inversion',
      'Inversion and rewriting',
      'Đảo ngữ và viết lại',
      'Trong văn phong trang trọng có thể bỏ if và đảo should/were/had lên trước chủ ngữ. Ý nghĩa điều kiện vẫn được giữ.',
      ['Should + S + V1, ...', 'Were + S + (to V / complement), ...', 'Had + S + V3, ...'],
      [
        'Should you need help tương đương if you should need help, thường lịch sự và trang trọng. Were I you dùng lời khuyên giả định.',
        'Had she known diễn tả điều kiện quá khứ không thật; với phủ định đặt not sau chủ ngữ trong mẫu đầy đủ: Had she not known.',
      ],
      [
        ex(
          'Should you need assistance, contact the tutor.',
          'Nếu cần trợ giúp, hãy liên hệ gia sư.',
          'Should you need',
        ),
        ex(
          'Had we checked the time, we would not have been late.',
          'Nếu đã kiểm tra giờ thì chúng tôi đã không trễ.',
          'Had we checked',
        ),
      ],
      [
        'Không đảo bằng did để thay if cho mọi câu loại 2. Đảo ngữ là lựa chọn văn phong, không bắt buộc để câu đúng.',
      ],
      [
        err(
          'Did I know the answer, I would tell you.',
          'If I knew the answer, I would tell you.',
          'Không dùng did-inversion như cách thay if cơ bản của loại 2.',
        ),
      ],
    ),
  ]),
  c('relatives', 'Relative Clauses', 'Mệnh đề quan hệ', [
    s(
      'relative-words',
      'Who, whom, which, that and whose',
      'Chọn từ quan hệ',
      'Từ quan hệ nối mệnh đề mô tả một danh từ. Chọn theo người/vật và vai trò chủ ngữ, tân ngữ hoặc sở hữu bên trong mệnh đề quan hệ.',
      [
        'person + who/that + V',
        'person + whom/who/that + S + V',
        'thing + which/that + clause',
        'whose + N',
      ],
      [
        'Who làm chủ ngữ cho người; whom làm tân ngữ trang trọng, đặc biệt sau giới từ. Whose diễn tả sở hữu cho người và cũng có thể cho vật/tổ chức.',
        'Where = ở đó/in which, when = vào lúc đó, why thường sau reason; chúng diễn tả vai trò trạng ngữ, không thay mọi tân ngữ.',
      ],
      [
        ex(
          'The student whose laptop broke used mine.',
          'Sinh viên có máy tính hỏng đã dùng máy tôi.',
          'whose laptop',
        ),
        ex(
          'This is the room where we met.',
          'Đây là căn phòng nơi chúng tôi gặp nhau.',
          'where we met',
        ),
      ],
      [
        'The room which we painted khác where we met: painted cần tân ngữ room, còn met đã đủ trong ngữ cảnh và cần nơi chốn.',
      ],
      [
        err(
          'The woman which teaches us is kind.',
          'The woman who teaches us is kind.',
          'Người làm chủ ngữ dùng who, không dùng which.',
        ),
      ],
    ),
    s(
      'defining-nondefining',
      'Defining and non-defining clauses',
      'Xác định và bổ sung',
      'Mệnh đề xác định giúp nhận diện đúng đối tượng; mệnh đề không xác định thêm thông tin về đối tượng đã rõ và được ngăn bằng dấu phẩy.',
      [
        'defining: N + relative clause (không phẩy)',
        'non-defining: N, relative clause, ...',
        'non-defining: không dùng that; không lược relative pronoun',
      ],
      [
        'Dấu phẩy có thể đổi nghĩa: My brothers who live here là các anh em sống ở đây trong tập lớn hơn; My brothers, who live here, xem toàn bộ nhóm anh em đó là đã xác định.',
        'Which có thể chỉ cả mệnh đề trước: He arrived late, which annoyed us. That không dùng ở dạng này hoặc ngay sau giới từ được đưa lên trước.',
      ],
      [
        ex(
          'Students who revise regularly usually feel more confident.',
          'Những sinh viên ôn đều thường tự tin hơn.',
          'who revise regularly',
        ),
        ex(
          'Mai, who lives next door, lent me a book.',
          'Mai, người sống cạnh nhà, cho tôi mượn sách.',
          'who lives next door',
        ),
      ],
      [
        'Không đặt dấu phẩy tùy ý quanh mệnh đề xác định. Trong mệnh đề không xác định, cả chủ ngữ lẫn tân ngữ quan hệ đều không được lược.',
      ],
      [
        err(
          'Mai, that lives nearby, is here.',
          'Mai, who lives nearby, is here.',
          'Không dùng that trong mệnh đề quan hệ không xác định.',
        ),
      ],
    ),
    s(
      'omission-reduction',
      'Omission, prepositions and reduction',
      'Lược bỏ và rút gọn',
      'Có thể lược đại từ quan hệ làm tân ngữ trong mệnh đề xác định. Rút gọn là thay cấu trúc hữu hạn bằng dạng không hữu hạn khi nghĩa và chủ thể cho phép.',
      [
        'object relative in defining clause → có thể bỏ',
        'active relative → V-ing (khi phù hợp)',
        'passive relative → V3',
        'first/last/only... + to V (khi phù hợp)',
      ],
      [
        'The book (that) I bought cho phép bỏ that vì I là chủ ngữ của bought. The student who came không bỏ who vì nó là chủ ngữ.',
        'Giới từ có thể ở cuối trong văn phong thông dụng: the person I spoke to. Đưa giới từ lên trước thì dùng whom/which và không bỏ chúng.',
      ],
      [
        ex(
          'The people waiting outside are students.',
          'Những người đang chờ ngoài kia là sinh viên.',
          'waiting outside',
        ),
        ex(
          'The report written yesterday is on the desk.',
          'Báo cáo được viết hôm qua ở trên bàn.',
          'written yesterday',
        ),
        ex('She was the first student to arrive.', 'Cô ấy là sinh viên đầu tiên đến.', 'to arrive'),
      ],
      [
        'Không rút gọn máy móc nếu làm mất quan hệ thời gian hoặc modal cần thiết. To V cũng có thể mang nghĩa khác, nên phải đọc lại toàn câu.',
      ],
      [
        err(
          'The student came yesterday is here.',
          'The student who came yesterday is here.',
          'Không lược đại từ quan hệ làm chủ ngữ bằng cách chỉ xóa who.',
        ),
      ],
    ),
  ]),
  c('reported', 'Reported Speech', 'Câu tường thuật', [
    s(
      'reported-statements',
      'Statements and backshift',
      'Câu kể và lùi thì',
      'Tường thuật truyền đạt nội dung thay vì lặp nguyên lời. Khi mốc tường thuật ở quá khứ, có thể lùi thì để nhìn phát ngôn từ mốc đó; thay đại từ và trạng ngữ theo người nói, nơi chốn và thời gian thực tế.',
      [
        'say (that) + clause',
        'tell + O + (that) + clause',
        'present → past; present perfect/past → past perfect (khi cần)',
      ],
      [
        'Không lùi thì máy móc nếu điều nói vẫn đúng/còn liên quan và người tường thuật chọn giữ góc nhìn hiện tại. Past perfect thường không lùi thêm.',
        'I/you không có một đáp án thay cố định: xác định người được nhắc. Here/now/tomorrow chỉ đổi khi vị trí hoặc thời điểm tham chiếu đã thay đổi.',
      ],
      [
        ex(
          '“I am tired,” Mai said. → Mai said that she was tired.',
          'Mai nói rằng cô ấy mệt.',
          'was tired',
        ),
        ex(
          'The teacher said that water boils at 100°C at standard atmospheric pressure.',
          'Giáo viên nói nước sôi ở 100°C ở áp suất khí quyển tiêu chuẩn.',
          'boils',
          'Giữ hiện tại cho một sự thật được người tường thuật chấp nhận.',
        ),
      ],
      [
        'Say không nhận người nghe trực tiếp như tell: say to me / tell me. Không chuyển mọi must thành had to nếu must mang nghĩa suy đoán.',
      ],
      [
        err(
          'She said me that she was busy.',
          'She told me that she was busy.',
          'Tell nhận tân ngữ người; say thường cần to trước người nghe.',
        ),
      ],
      {
        table: {
          headers: ['Trực tiếp', 'Tường thuật quá khứ thường gặp'],
          rows: [
            ['am/is/are; V1(s/es)', 'was/were; V2'],
            ['am/is/are + V-ing', 'was/were + V-ing'],
            ['have/has + V3', 'had + V3'],
            ['will / can / may', 'would / could / might'],
            ['now / today / tomorrow', 'then / that day / the next day (khi đổi mốc)'],
            ['here / this', 'there / that (khi đổi tham chiếu)'],
          ],
        },
      },
    ),
    s(
      'reported-questions',
      'Reported questions',
      'Tường thuật câu hỏi',
      'Câu hỏi được tường thuật như một mệnh đề nội dung với trật tự trần thuật, không giữ đảo trợ động từ của câu hỏi trực tiếp.',
      [
        'ask + (O) + wh-word + S + V',
        'ask + (O) + if/whether + S + V',
        'whether + to V; whether ... or not',
      ],
      [
        'Yes/no questions dùng if/whether; Wh-questions giữ từ hỏi. Không giữ do/does/did làm trợ động từ hỏi nếu chúng không có vai trò khác trong mệnh đề mới.',
        'Không dùng dấu chấm hỏi chỉ vì mệnh đề được tường thuật là câu hỏi; dấu câu của cả câu theo chức năng mệnh đề chính.',
      ],
      [
        ex(
          '“Where do you live?” → She asked where I lived.',
          'Cô ấy hỏi tôi sống ở đâu.',
          'where I lived',
        ),
        ex(
          '“Are you ready?” → He asked if we were ready.',
          'Anh ấy hỏi chúng tôi đã sẵn sàng chưa.',
          'if we were ready',
        ),
      ],
      [
        'Subject questions như who broke it đã có trật tự giống trần thuật, không cần thêm một chủ ngữ giả.',
      ],
      [
        err(
          'She asked where did I live.',
          'She asked where I lived.',
          'Mệnh đề tường thuật câu hỏi không đảo did lên trước chủ ngữ.',
        ),
      ],
    ),
    s(
      'reported-directives',
      'Commands, requests and reporting verbs',
      'Mệnh lệnh, yêu cầu và gợi ý',
      'Động từ tường thuật có thể thể hiện mục đích phát ngôn, không chỉ say/tell. Mỗi động từ đi kèm một mẫu bổ ngữ cần được giữ đúng.',
      [
        'tell/ask/order/remind/advise + O + (not) to V',
        'suggest/recommend + V-ing / that-clause',
        'apologise for + V-ing; warn O not to V',
      ],
      [
        'Câu yêu cầu lịch sự vẫn có thể tường thuật bằng asked someone to do. Suggest không mặc định dùng suggest someone to do.',
        'Promise/offer/refuse nhận to V; admit/deny nhận V-ing; accuse someone of V-ing và congratulate someone on V-ing cần tân ngữ + giới từ.',
      ],
      [
        ex(
          '“Please sit down.” → She asked us to sit down.',
          'Cô ấy đề nghị chúng tôi ngồi xuống.',
          'asked us to sit down',
        ),
        ex(
          '“Let’s revise together.” → He suggested revising together.',
          'Anh ấy gợi ý ôn tập cùng nhau.',
          'suggested revising',
        ),
      ],
      [
        'Cấu trúc that + subjunctive như suggested that she study dùng V1 không chia ngôi; should + V1 cũng có trong Anh–Anh.',
      ],
      [
        err(
          'He suggested me to wait.',
          'He suggested that I wait.',
          'Suggest dùng that-clause hoặc V-ing, không theo mẫu tell me to wait.',
        ),
      ],
    ),
  ]),
  c('questions', 'Questions & Question Tags', 'Câu hỏi và câu hỏi đuôi', [
    s(
      'direct-questions',
      'Yes/no, wh-, subject and object questions',
      'Câu hỏi trực tiếp',
      'Yes/no questions đảo trợ động từ/be lên trước chủ ngữ. Wh-questions hỏi thông tin; phải phân biệt hỏi chủ ngữ với hỏi tân ngữ.',
      [
        'Auxiliary / be / modal + S + ...?',
        'Wh + auxiliary + S + V1 ...?',
        'Who/What + V (subject question)?',
      ],
      [
        'Câu hỏi chủ ngữ không dùng do-support thông thường: Who called you? Hỏi tân ngữ mới dùng Who did you call?',
        'Câu hỏi lựa chọn dùng or: Would you like tea or coffee? Câu hỏi phủ định có thể thể hiện ngạc nhiên hoặc mong chờ; câu trả lời yes/no theo sự thật được xác nhận.',
      ],
      [
        ex(
          'Who sent the email? Who did you send it to?',
          'Ai gửi email? Bạn gửi nó cho ai?',
          'Who sent',
        ),
        ex('Isn’t she coming? Yes, she is.', 'Cô ấy không đến à? Có, cô ấy đến.', 'Yes, she is'),
      ],
      ['Với be không thêm do trong mẫu cơ bản: Are you tired?, không Do you be tired?'],
      [
        err(
          'Who did break the window? (câu hỏi trung tính)',
          'Who broke the window?',
          'Không cần did cho câu hỏi chủ ngữ trung tính; did có thể xuất hiện khi nhấn mạnh đối lập.',
        ),
      ],
    ),
    s(
      'indirect-questions',
      'Indirect and embedded questions',
      'Câu hỏi gián tiếp và lồng ghép',
      'Một câu hỏi có thể chứa mệnh đề hỏi bên trong. Mệnh đề bên trong dùng trật tự chủ ngữ–động từ, dù cả câu ngoài là một câu hỏi lịch sự.',
      [
        'Could you tell me + wh-word + S + V?',
        'Do you know + if/whether + S + V?',
        'I wonder + wh/if/whether + S + V',
      ],
      [
        'Phân biệt câu ngoài và mệnh đề trong: Could you tell me where the station is? đảo ở could you, không đảo station is.',
        'Whether dùng được trước to V và sau giới từ; if không thay được trong mọi trường hợp.',
      ],
      [
        ex(
          'Could you tell me when the class starts?',
          'Bạn có thể cho tôi biết lớp bắt đầu lúc nào không?',
          'when the class starts',
        ),
        ex(
          'I am not sure whether to join.',
          'Tôi chưa chắc có nên tham gia không.',
          'whether to join',
        ),
      ],
      ['Giữ dấu hỏi khi mệnh đề chính là câu hỏi; I wonder where she lives thường là câu kể.'],
      [
        err(
          'Do you know where is the library?',
          'Do you know where the library is?',
          'Mệnh đề lồng bên trong không đảo be.',
        ),
      ],
    ),
    s(
      'question-tags',
      'Question tags and special cases',
      'Câu hỏi đuôi',
      'Câu hỏi đuôi thường kiểm tra/xin xác nhận. Mẫu thông dụng đảo cực tính: mệnh đề khẳng định + đuôi phủ định và ngược lại, với cùng trợ động từ/thì.',
      [
        'positive clause, negative auxiliary + pronoun?',
        'negative clause, positive auxiliary + pronoun?',
        'I am ..., aren’t I?; Let’s ..., shall we?',
      ],
      [
        'Chọn đại từ thay chủ ngữ và trợ động từ đúng; nếu mệnh đề không có trợ động từ/be/modal thì dùng do/does/did.',
        'Nobody/never/hardly mang nghĩa phủ định nên đuôi thường khẳng định. Everyone/someone thường quy chiếu they ở đuôi; there giữ there. Mệnh lệnh thường dùng will you? tùy sắc thái.',
      ],
      [
        ex('She has finished, hasn’t she?', 'Cô ấy làm xong rồi, đúng không?', 'hasn’t she'),
        ex('Nobody called, did they?', 'Không ai gọi, đúng không?', 'did they'),
        ex('Let’s take a break, shall we?', 'Chúng ta nghỉ một chút nhé?', 'shall we'),
      ],
      [
        'Ngữ điệu xuống thường mong xác nhận; lên có thể hỏi thật. Có các đuôi cùng cực tính để biểu lộ thái độ, không phải mọi tag đều đảo cực tính.',
      ],
      [
        err(
          'He never complains, doesn’t he?',
          'He never complains, does he?',
          'Never đã phủ định, nên đuôi khẳng định.',
        ),
      ],
    ),
  ]),
  c('wishes', 'Wishes & Preferences', 'Ước muốn và sở thích', [
    s(
      'wish-ifonly',
      'Wish and if only',
      'Ước điều khác thực tế',
      'Wish/if only thường diễn tả mong thực tế khác đi. Thời của dạng động từ thể hiện điều mong khác ở hiện tại, quá khứ hoặc mong một sự thay đổi.',
      [
        'wish/if only + past simple = khác hiện tại',
        'wish/if only + had V3 = hối tiếc quá khứ',
        'wish + would + V1 = mong thay đổi/sẵn lòng',
        'wish + could + V1 = mong có khả năng',
      ],
      [
        'Dùng past cho trạng thái hiện tại không như ý, past perfect cho việc quá khứ không đổi được. Wish...would thường liên quan hành vi/sự thay đổi mong đợi, không phải một dạng tương lai trung tính.',
        'Hope dùng cho mong điều có thể xảy ra; wish thường nói điều không thật/khó đạt trong các mẫu này.',
      ],
      [
        ex('I wish I knew the answer.', 'Ước gì tôi biết đáp án.', 'wish I knew'),
        ex('She wishes she had revised earlier.', 'Cô ấy ước đã ôn sớm hơn.', 'had revised'),
        ex(
          'I wish the neighbours would turn the music down.',
          'Tôi mong hàng xóm chịu vặn nhỏ nhạc.',
          'would turn',
        ),
      ],
      [
        'If only nhấn mạnh cảm xúc hơn wish. Were được dùng trong giả định trang trọng; was có thể gặp trong giao tiếp.',
      ],
      [
        err(
          'I wish I know the rule.',
          'I wish I knew the rule.',
          'Mong khác hiện tại dùng dạng quá khứ trong cấu trúc wish.',
        ),
      ],
    ),
    s(
      'prefer-rather',
      'Prefer, would prefer and would rather',
      'Thích và lựa chọn',
      'Prefer có thể nói sở thích chung; would prefer/would rather thường nêu lựa chọn trong tình huống cụ thể. Cần giữ hai vế song song.',
      [
        'prefer N/V-ing to N/V-ing',
        'prefer to V rather than V1',
        'would prefer to V; would rather V1 than V1',
        'would rather + other S + past simple',
      ],
      [
        'To trong prefer tea to coffee là giới từ, còn to trong prefer to study là dấu nguyên mẫu. Would rather không đi với to trước động từ trực tiếp.',
        'Would rather you stayed nói mong người khác làm theo lựa chọn của mình, không nhất thiết là thời quá khứ. Với mong khác quá khứ có thể dùng would rather + S + had V3.',
      ],
      [
        ex(
          'I prefer studying in the morning to studying at night.',
          'Tôi thích học buổi sáng hơn học ban đêm.',
          'prefer studying',
        ),
        ex(
          'I would rather you checked the facts first.',
          'Tôi muốn bạn kiểm tra sự thật trước.',
          'you checked',
        ),
      ],
      [
        'Không đổi to thành than trong prefer A to B; would rather dùng than khi so sánh hai hành động.',
      ],
      [
        err(
          'I would rather to stay home.',
          'I would rather stay home.',
          'Sau would rather trực tiếp dùng V1 không to.',
        ),
      ],
    ),
    s(
      'time-better',
      'It’s time and had better',
      'Đã đến lúc và lời khuyên mạnh',
      'It’s time/high time thể hiện việc đã nên làm; dạng quá khứ sau một chủ ngữ riêng có thể mang nghĩa hiện tại. Had better khuyên một hành động cụ thể, thường gợi hậu quả nếu không làm.',
      [
        'It’s time + (for O) + to V',
        'It’s time/high time + S + past simple',
        'S + had better (not) + V1',
      ],
      [
        'It’s high time thường hàm ý đã chậm hoặc nên làm từ trước. Had trong had better không phải dấu chỉ quá khứ; câu thường hướng đến hiện tại/tương lai.',
        'Phân biệt would rather (lựa chọn của người nói) với had better (lời khuyên mang tính tình huống).',
      ],
      [
        ex('It is time for us to leave.', 'Đã đến lúc chúng ta đi.', 'for us to leave'),
        ex(
          'You had better save the file before the battery dies.',
          'Bạn nên lưu file trước khi hết pin.',
          'had better save',
        ),
      ],
      ['Phủ định had better not, không dùng don’t had better.'],
      [
        err(
          'You had better to hurry.',
          'You had better hurry.',
          'Sau had better dùng nguyên mẫu không to.',
        ),
      ],
    ),
  ]),
  c('transformations', 'Sentence Transformation', 'Biến đổi cấu trúc câu', [
    s(
      'degree-transformation',
      'Too, enough, so and such',
      'Mức độ và hệ quả',
      'Các cấu trúc mức độ liên hệ một đặc điểm với khả năng hoặc hệ quả. Khi viết lại cần giữ cả nghĩa phủ định và chủ thể thực hiện.',
      [
        'too + Adj/Adv + (for O) + to V',
        'Adj/Adv + enough + (for O) + to V',
        'so + Adj/Adv + that + clause',
        'such + (a/an) + Adj + N + that + clause',
      ],
      [
        'Too...to thường có nghĩa quá mức để thực hiện: too hot to drink hàm ý không thể/không nên uống trong tình huống đó. Enough...to biểu thị đạt mức cần thiết.',
        'So đi với tính từ/trạng từ; such đi với cụm danh từ. Với much/many/few/little chỉ lượng thường dùng so: so many books.',
      ],
      [
        ex(
          'The box is too heavy for me to lift.',
          'Hộp quá nặng để tôi nhấc.',
          'too heavy for me to lift',
        ),
        ex(
          'It was such a useful talk that I took many notes.',
          'Buổi nói chuyện hữu ích đến mức tôi ghi rất nhiều.',
          'such a useful talk',
        ),
      ],
      [
        'Little nghĩa nhỏ trong a little child khác little chỉ lượng. Không gán một công thức duy nhất cho mọi trường hợp từ này.',
      ],
      [
        err(
          'It was so a difficult question.',
          'It was such a difficult question.',
          'Trước cụm a + Adj + N dùng such trong mẫu này.',
        ),
      ],
    ),
    s(
      'time-cause-concession',
      'Time, cause and concession rewrites',
      'Thời gian, nguyên nhân và nhượng bộ',
      'Viết lại câu không chỉ đổi từ nối: cần chuyển mệnh đề sang cụm danh từ/V-ing khi cấu trúc đích yêu cầu và giữ nguyên người thực hiện.',
      [
        'S + spend(s) + time + V-ing ↔ It takes + O + time + to V',
        'because + clause ↔ because of + NP/V-ing',
        'although + clause ↔ despite/in spite of + NP/V-ing',
      ],
      [
        'Spend cần người làm chủ ngữ; take trong mẫu này thường dùng it làm chủ ngữ hình thức. Đổi her trong It took her thành she trong She spent.',
        'Khi rút mệnh đề có cùng chủ thể sang V-ing, kiểm tra tránh dangling modifier: chủ thể của V-ing phải được hiểu rõ từ mệnh đề chính.',
      ],
      [
        ex(
          'It took Mai an hour to finish. → Mai spent an hour finishing.',
          'Mai mất một giờ để hoàn thành.',
          'spent an hour finishing',
        ),
        ex(
          'Although she was tired, she continued. → Despite being tired, she continued.',
          'Dù mệt, cô ấy vẫn tiếp tục.',
          'Despite being tired',
        ),
      ],
      ['Không bỏ phủ định khi chuyển đổi: although he was not ready → despite not being ready.'],
      [
        err(
          'Despite was tired, she worked.',
          'Despite being tired, she worked.',
          'Sau despite cần cụm từ, không dùng động từ hữu hạn was đứng riêng.',
        ),
      ],
    ),
    s(
      'object-constructions',
      'It, object complements and verb patterns',
      'Các cấu trúc viết lại thông dụng',
      'Một số động từ/tính từ yêu cầu khung cấu trúc nhất định. Viết lại đúng phải giữ nghĩa và vị trí tân ngữ, không chỉ nhận ra từ khóa.',
      [
        'It is + Adj + (for/of O) + to V',
        'find + it + Adj + to V',
        'prevent + O + from + V-ing',
        'allow/advise/remind + O + to V',
      ],
      [
        'Find it difficult to concentrate dùng it làm tân ngữ hình thức cho nội dung to concentrate. Prevent...from... mang nghĩa ngăn cản; remind...to... là nhắc việc cần làm.',
        'Allow/advise không có tân ngữ người có thể nhận V-ing, nhưng có người cụ thể thường dùng O + to V.',
      ],
      [
        ex(
          'I find it difficult to concentrate in a noisy room.',
          'Tôi thấy khó tập trung trong phòng ồn.',
          'find it difficult to concentrate',
        ),
        ex(
          'The rain prevented us from going out.',
          'Mưa ngăn chúng tôi ra ngoài.',
          'prevented us from going',
        ),
      ],
      ['Không dùng allow someone V-ing theo mẫu nguyên mẫu có tân ngữ người.'],
      [
        err(
          'She reminded me checking the date.',
          'She reminded me to check the date.',
          'Remind + O + to V cho việc cần làm.',
        ),
      ],
    ),
    s(
      'meaning-preservation',
      'Comparisons, voice and reports',
      'Giữ nghĩa khi biến đổi',
      'So sánh, bị động, tường thuật và sở thích có những cách viết tương đương nhưng chỉ đúng khi điều kiện nghĩa được giữ. Luôn đọc lại đại từ, thì, phủ định và phạm vi so sánh.',
      [
        'A is taller than B ↔ B is not as tall as A',
        'active O → passive S + be + V3',
        'direct statement → report with correct perspective',
      ],
      [
        'Không biến “một trong những người giỏi nhất” thành “người giỏi nhất” vì thay mức khẳng định. Tường thuật phải xét ai nói và thời điểm tường thuật.',
        'Đổi active/passive giữ thời gian và tác nhân khi tác nhân mang thông tin cần thiết. Đổi prefer sang would rather cần kiểm tra khác biệt sở thích chung với lựa chọn cụ thể.',
      ],
      [
        ex(
          'This route is shorter than that one. → That route is not as short as this one.',
          'Tuyến này ngắn hơn tuyến kia. → Tuyến kia không ngắn bằng tuyến này.',
          'not as short as',
        ),
        ex(
          'They are repairing the bridge. → The bridge is being repaired.',
          'Họ đang sửa cầu. → Cầu đang được sửa.',
          'is being repaired',
        ),
      ],
      ['Không có công thức viết lại nào đúng cho mọi câu chỉ dựa trên một từ khóa.'],
      [
        err(
          'She is one of the best students. → She is the best student.',
          'She is one of the best students. → She is among the best students.',
          'Phải giữ nghĩa thuộc nhóm xuất sắc, không biến thành duy nhất cao nhất.',
        ),
      ],
    ),
  ]),
  c('word-formation', 'Word Formation & Common Errors', 'Cấu tạo từ và lỗi thường gặp', [
    s(
      'families-affixes',
      'Word families, prefixes and suffixes',
      'Họ từ, tiền tố và hậu tố',
      'Một họ từ gồm những từ liên hệ về gốc nhưng khác chức năng và đôi khi khác nghĩa. Hậu tố thường báo từ loại; tiền tố thường đổi nghĩa. Chính tả và trọng âm cũng có thể đổi.',
      [
        'N: -tion/-sion/-ment/-ness/-ity',
        'Adj: -ful/-less/-ous/-ive/-able',
        'V: -ise/-ize/-en/-ify; Adv: thường -ly',
      ],
      [
        'Muốn điền dạng từ, xác định vị trí cú pháp rồi xét nghĩa tích cực/phủ định và số ít/số nhiều. Không chỉ thêm hậu tố quen thuộc.',
        'Un-, in-/im-/il-/ir-, dis- thường tạo phủ định với các gốc khác nhau; re- làm lại; mis- sai; over-/under- quá/thiếu. Không tùy ý thay un- cho mọi tiền tố phủ định.',
      ],
      [
        ex(
          'Her explanation was clear and helpful.',
          'Lời giải thích của cô ấy rõ ràng và hữu ích.',
          'explanation',
        ),
        ex(
          'They successfully completed a difficult project.',
          'Họ hoàn thành thành công một dự án khó.',
          'successfully',
        ),
      ],
      [
        'Không phải từ kết thúc -ly đều là trạng từ, và không phải mọi từ cùng gốc có nghĩa khớp hoàn toàn.',
      ],
      [
        err(
          'He answered the question successful.',
          'He answered the question successfully.',
          'Cần trạng từ bổ nghĩa cách trả lời.',
        ),
      ],
      {
        table: {
          headers: ['Noun', 'Verb', 'Adjective', 'Adverb'],
          rows: [
            ['success', 'succeed', 'successful', 'successfully'],
            ['decision', 'decide', 'decisive', 'decisively'],
            ['explanation', 'explain', 'explanatory', '—'],
            ['creation', 'create', 'creative', 'creatively'],
            ['care', 'care', 'careful/careless', 'carefully/carelessly'],
            ['difference', 'differ', 'different', 'differently'],
            ['confidence', '—', 'confident', 'confidently'],
            ['strength', 'strengthen', 'strong', 'strongly'],
            ['beauty', 'beautify', 'beautiful', 'beautifully'],
            ['information', 'inform', 'informative', '—'],
          ],
        },
      },
    ),
    s(
      'confusable-words',
      'Commonly confused forms',
      'Từ và nhóm cấu trúc dễ nhầm',
      'Các từ gần hình thức không nhất thiết thay nhau được. Phân biệt từ loại, hướng của hành động và cách kết hợp với tân ngữ.',
      [
        'advice (N) / advise (V)',
        'borrow from / lend to',
        'rise (intransitive) / raise + O',
        'affect (thường V) / effect (thường N)',
      ],
      [
        'Advice là lời khuyên không đếm được; advise là khuyên. Borrow nhận về tạm thời; lend cho mượn. Rise tự tăng; raise làm thứ khác tăng.',
        'Accept là chấp nhận, except là ngoại trừ. Economic liên quan nền kinh tế, economical tiết kiệm. Sensitive nhạy cảm, sensible hợp lý.',
      ],
      [
        ex(
          'Could you lend me a book? I will borrow it for a week.',
          'Bạn cho tôi mượn sách được không? Tôi sẽ mượn một tuần.',
          'lend me',
        ),
        ex(
          'Prices rise when companies raise them.',
          'Giá tăng khi doanh nghiệp tăng giá.',
          'raise them',
        ),
      ],
      [
        'Effect có thể là động từ trang trọng nghĩa thực hiện/tạo ra, affect có nghĩa danh từ chuyên ngành; bảng này nêu cách dùng thường gặp, không phủ nhận nghĩa khác.',
      ],
      [
        err(
          'Please give me an advise.',
          'Please give me some advice.',
          'Cần danh từ không đếm được advice, không phải động từ advise.',
        ),
      ],
    ),
    s(
      'error-checklist',
      'A systematic error checklist',
      'Quy trình tìm và sửa lỗi',
      'Đọc toàn câu để hiểu nghĩa, tìm chủ ngữ và động từ chính, rồi kiểm tra các quan hệ có thể đánh giá được: số, thì, dạng từ, bổ ngữ, giới từ, liên kết và song song.',
      [
        'meaning → S/V → tense/agreement → word form → pattern → punctuation',
        'a/an + singular countable N; modal + V1; preposition + V-ing',
      ],
      [
        'Danh từ: kiểm tra tính đếm được, số nhiều và sở hữu. Đại từ/mạo từ: kiểm tra vai trò, tham chiếu, âm đầu và mức xác định.',
        'Động từ: kiểm tra mốc thời gian, hòa hợp, chủ động/bị động và dạng theo sau. Cuối cùng kiểm tra liên từ, so sánh, từ loại và cấu trúc song song.',
      ],
      [
        ex(
          'The information is useful, and the examples are clear.',
          'Thông tin hữu ích và các ví dụ rõ ràng.',
          'information is',
        ),
        ex(
          'She is interested in learning and enjoys practising.',
          'Cô ấy thích học và thích luyện tập.',
          'in learning',
        ),
      ],
      [
        'Không sửa một câu chỉ vì khác một mẫu đã học; xem liệu cách dùng đó có nghĩa/phương ngữ/văn phong hợp lệ. “Sai” trong bảng là sai đối với ý nghĩa đang xét.',
      ],
      [
        err(
          'Each students have many homeworks.',
          'Each student has a lot of homework.',
          'Each + N số ít; động từ has; homework không đếm được.',
        ),
      ],
      {
        table: {
          headers: ['Sai ở nghĩa đang xét', 'Đúng', 'Nguyên nhân'],
          rows: [
            ['She have two childs.', 'She has two children.', 'hòa hợp và số nhiều bất quy tắc'],
            ['I have seen him yesterday.', 'I saw him yesterday.', 'mốc quá khứ đã kết thúc'],
            ['She is more taller.', 'She is taller.', 'so sánh hơn đánh dấu hai lần'],
            ['Despite it rained, we went.', 'Although it rained, we went.', 'mệnh đề sau giới từ'],
            ['He suggested to leave.', 'He suggested leaving.', 'mẫu động từ'],
            [
              'He speaks English fluent.',
              'He speaks English fluently.',
              'trạng từ bổ nghĩa động từ',
            ],
            [
              'I look forward to see you.',
              'I look forward to seeing you.',
              'to là giới từ trong cụm này',
            ],
            [
              'Because it was late, so we left.',
              'Because it was late, we left.',
              'không dùng because và so cho cùng liên kết',
            ],
          ],
        },
      },
    ),
  ]),
];
