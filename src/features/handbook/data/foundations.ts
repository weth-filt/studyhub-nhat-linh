import { chapter as c, section as s, ex, err } from '../types';

export const foundations = [
  c('word-classes', 'Parts of Speech', 'Từ loại', [
    s(
      'major-classes',
      'Nouns, verbs, adjectives and adverbs',
      'Bốn từ loại nội dung',
      'Từ loại cho biết một từ hoạt động như thế nào trong câu. Danh từ gọi tên người/vật/ý niệm; động từ diễn tả hành động hoặc trạng thái; tính từ mô tả danh từ; trạng từ bổ nghĩa động từ, tính từ, trạng từ hoặc cả câu.',
      ['Determiner + (Adj) + N', 'S + V; Adv + Adj; V + Adv'],
      [
        'Nhận diện từ bằng vị trí và chức năng chứ không chỉ bằng nghĩa tiếng Việt. Một từ có thể đổi từ loại khi đổi cấu trúc.',
        'Sau a/an/the hoặc tính từ sở hữu thường là một cụm danh từ; sau động từ nối thường cần tính từ, không phải trạng từ chỉ cách thức.',
      ],
      [
        ex(
          'The careful student writes neatly.',
          'Người sinh viên cẩn thận viết gọn gàng.',
          'writes',
          'Student là danh từ; careful là tính từ; writes là động từ; neatly là trạng từ.',
        ),
        ex(
          'Her explanation was extremely clear.',
          'Lời giải thích của cô ấy cực kỳ rõ ràng.',
          'extremely clear',
          'Extremely bổ nghĩa clear; clear bổ nghĩa chủ ngữ qua was.',
        ),
      ],
      [
        'Không phải mọi từ kết thúc bằng -ly đều là trạng từ: friendly, lovely thường là tính từ. Fast, hard có thể là tính từ hoặc trạng từ.',
      ],
      [
        err(
          'She speaks English fluent.',
          'She speaks English fluently.',
          'Cần trạng từ mô tả cách nói, không phải tính từ fluent.',
        ),
      ],
      {
        table: {
          headers: ['Loại', 'Vai trò', 'Ví dụ'],
          rows: [
            ['Noun', 'Tên gọi, làm đầu cụm danh từ', 'student, freedom'],
            ['Verb', 'Hành động/trạng thái', 'write, seem'],
            ['Adjective', 'Đặc điểm danh từ', 'careful, clear'],
            ['Adverb', 'Cách thức/mức độ/thời gian', 'neatly, very, soon'],
          ],
        },
      },
    ),
    s(
      'function-words',
      'Pronouns, determiners and connectors',
      'Từ chức năng',
      'Đại từ thay hoặc giữ vị trí cụm danh từ; từ hạn định xác định phạm vi danh từ; giới từ biểu thị quan hệ; liên từ nối thành phần; thán từ biểu lộ phản ứng.',
      ['Pronoun + V; Preposition + N / V-ing', 'Determiner + N; clause + conjunction + clause'],
      [
        'Phân biệt this trong this book (hạn định) với this trong This is useful (đại từ).',
        'Giới từ cần một bổ ngữ; liên từ phụ thuộc mở một mệnh đề có chủ ngữ và động từ. Thán từ như oh, wow đứng tương đối độc lập.',
      ],
      [
        ex(
          'Those books belong to her.',
          'Những quyển sách đó thuộc về cô ấy.',
          'Those',
          'Those hạn định books; her làm tân ngữ sau to.',
        ),
        ex(
          'Oh, I left because it was late.',
          'Ồ, tôi đã đi vì lúc đó muộn rồi.',
          'because',
          'Oh là thán từ, because nối mệnh đề nguyên nhân.',
        ),
      ],
      [
        'Trong ngữ pháp hiện đại, a/an/the được xếp vào determiners; một số sách truyền thống phân nhóm hơi khác nhưng chức năng trong câu không đổi.',
      ],
      [
        err(
          'Because of she was tired, she left.',
          'Because she was tired, she left.',
          'Because nhận mệnh đề; because of nhận cụm danh từ hoặc V-ing.',
        ),
      ],
    ),
    s(
      'position-affixes',
      'Position, prefixes and suffixes',
      'Vị trí và dấu hiệu hình thái',
      'Hậu tố có thể gợi ý từ loại, tiền tố thường đổi nghĩa. Đây là công cụ phỏng đoán khi đọc, không phải quy tắc tuyệt đối cho mọi từ.',
      [
        '-tion / -ment / -ness → thường là N',
        '-ous / -ful / -able → thường là Adj',
        'Adj + -ly → thường là Adv',
      ],
      [
        'Đối chiếu dấu hiệu hình thái với vị trí: decision là danh từ nhưng decide là động từ. Tiền tố un-, dis-, re- lần lượt thường mang nghĩa phủ định, trái nghĩa hoặc làm lại.',
        'Nhóm từ có nhiều chức năng: work (công việc/làm việc), light (ánh sáng/nhẹ/thắp sáng), well (tốt/khỏe/giếng) phải được hiểu trong ngữ cảnh.',
      ],
      [
        ex(
          'We need a practical solution.',
          'Chúng ta cần một giải pháp thực tế.',
          'solution',
          'Sau a practical cần danh từ, phù hợp hậu tố -tion.',
        ),
        ex(
          'Please rewrite the unclear sentence.',
          'Hãy viết lại câu chưa rõ.',
          'rewrite',
          'Re- gợi nghĩa làm lại; un- trong unclear mang nghĩa phủ định.',
        ),
      ],
      [
        'Đừng tạo từ bằng hậu tố một cách tùy ý: succeed → success → successful → successfully là một họ từ cần học theo nhóm.',
      ],
      [
        err(
          'The project was a successful.',
          'The project was a success.',
          'Sau a cần đầu cụm danh từ success; successful là tính từ.',
        ),
      ],
    ),
  ]),
  c('sentence-structure', 'Sentence Structure', 'Thành phần và cấu trúc câu', [
    s(
      'elements',
      'S, V, O, C and A',
      'Các thành phần câu',
      'S là chủ ngữ; V là động từ/cụm động từ; O là tân ngữ; C là bổ ngữ xác định hoặc mô tả S/O; A là trạng ngữ. IO là tân ngữ gián tiếp (người nhận), DO là tân ngữ trực tiếp (vật được chuyển).',
      ['S + V', 'S + V + O', 'S + V + C', 'S + V + IO + DO', 'S + V + O + C'],
      [
        'Trước hết tìm động từ hữu hạn, rồi xác định ai/cái gì thực hiện hoặc được nói tới. Không phải cụm sau động từ nào cũng là tân ngữ.',
        'Intransitive verbs như arrive không nhận tân ngữ trực tiếp; transitive verbs như buy nhận tân ngữ; linking verbs như seem nối chủ ngữ với bổ ngữ.',
      ],
      [
        ex(
          'Linh gave her friend a notebook.',
          'Linh tặng bạn một quyển vở.',
          'gave',
          'Her friend là IO; a notebook là DO.',
        ),
        ex(
          'They painted the door blue.',
          'Họ sơn cửa màu xanh.',
          'blue',
          'Blue là bổ ngữ của the door, không phải trạng từ của painted.',
        ),
        ex(
          'The guests arrived early.',
          'Khách đến sớm.',
          'arrived',
          'Arrived không có tân ngữ; early là trạng ngữ.',
        ),
      ],
      [
        'Một động từ có thể vừa nội động vừa ngoại động tùy nghĩa: She runs every day / She runs a shop.',
      ],
      [
        err(
          'She explained me the rule.',
          'She explained the rule to me.',
          'Explain thường theo mẫu V + DO + to + người nhận, không dùng mẫu give someone something.',
        ),
      ],
    ),
    s(
      'clause-types',
      'Phrases and clauses',
      'Cụm từ và mệnh đề',
      'Cụm từ hoạt động như một đơn vị nhưng không có đủ cấu trúc chủ ngữ–động từ hữu hạn. Mệnh đề có một cấu trúc vị ngữ; mệnh đề độc lập có thể đứng thành câu, mệnh đề phụ thuộc cần gắn với cấu trúc chính.',
      [
        'Independent clause = S + finite V (+ complements)',
        'Dependent clause = subordinator + S + V',
      ],
      [
        'After the lesson là cụm giới từ; after the lesson ended là mệnh đề. Mệnh đề phụ thuộc có thể làm danh ngữ, định ngữ hoặc trạng ngữ.',
        'Không để một mệnh đề bắt đầu bằng because/although đứng riêng như một câu hoàn chỉnh trong văn viết chuẩn nếu thiếu mệnh đề chính.',
      ],
      [
        ex(
          'After the lesson ended, we went home.',
          'Sau khi tiết học kết thúc, chúng tôi về nhà.',
          'After the lesson ended',
        ),
        ex(
          'The book on the desk is mine.',
          'Quyển sách trên bàn là của tôi.',
          'on the desk',
          'Cụm giới từ bổ nghĩa book, không chứa một mệnh đề riêng.',
        ),
      ],
      [
        'Một số mệnh đề không hữu hạn có chủ ngữ hiểu ngầm: To learn well takes practice. Không phải mọi mệnh đề đều có động từ chia thì.',
      ],
      [
        err(
          'Because the bus was late.',
          'I walked because the bus was late.',
          'Cần bổ sung mệnh đề chính để diễn đạt trọn ý trong ngữ cảnh này.',
        ),
      ],
    ),
    s(
      'sentence-types',
      'Simple, compound and complex sentences',
      'Các kiểu câu',
      'Phân loại câu dựa trên số mệnh đề độc lập và phụ thuộc, không dựa trên độ dài. Một câu đơn vẫn có thể có chủ ngữ hoặc vị ngữ ghép.',
      [
        'Simple: 1 independent clause',
        'Compound: independent clause + coordinating conjunction + independent clause',
        'Complex: independent + dependent clause',
        'Compound-complex: ≥2 independent + ≥1 dependent clause',
      ],
      [
        'Câu ghép nối hai mệnh đề độc lập bằng dấu chấm phẩy hoặc dấu phẩy + FANBOYS. Câu phức có mệnh đề phụ như because, when, who.',
        'Câu ghép–phức kết hợp cả hai, hữu ích khi trình bày nhiều ý nhưng cần kiểm soát quan hệ và dấu câu.',
      ],
      [
        ex(
          'I stayed home, and I revised because it was raining.',
          'Tôi ở nhà và ôn bài vì trời đang mưa.',
          'because it was raining',
          'Hai mệnh đề độc lập cùng một mệnh đề phụ.',
        ),
        ex(
          'Linh and Mai read and take notes.',
          'Linh và Mai đọc sách và ghi chú.',
          'read and take notes',
          'Vẫn là một mệnh đề độc lập có chủ ngữ và vị ngữ ghép.',
        ),
      ],
      ['Không nối hai mệnh đề độc lập chỉ bằng dấu phẩy (comma splice).'],
      [
        err(
          'I was tired, I went to bed.',
          'I was tired, so I went to bed.',
          'Dùng liên từ, dấu chấm hoặc dấu chấm phẩy giữa hai mệnh đề độc lập.',
        ),
      ],
    ),
  ]),
  c('nouns', 'Nouns', 'Danh từ', [
    s(
      'noun-types',
      'Common, proper, concrete and abstract nouns',
      'Phân loại danh từ',
      'Common nouns là tên chung; proper nouns là tên riêng; concrete nouns chỉ thứ có thể cảm nhận; abstract nouns chỉ ý niệm/trạng thái; collective nouns gọi một nhóm như team, family.',
      ['Proper nouns → viết hoa', 'a team of + plural N'],
      [
        'Phân loại theo nghĩa có thể chồng lấp: team vừa là danh từ chung vừa là danh từ tập hợp.',
        'Học danh từ cùng mạo từ và dạng số nhiều, vì bản dịch tiếng Việt không cho biết chắc danh từ đếm được hay không.',
      ],
      [
        ex(
          'Hanoi is a city with a long history.',
          'Hà Nội là thành phố có lịch sử lâu đời.',
          'Hanoi',
          'Hanoi là tên riêng; city là tên chung.',
        ),
        ex(
          'The team showed great courage.',
          'Đội đã thể hiện lòng can đảm lớn.',
          'courage',
          'Team là tập hợp, courage là trừu tượng.',
        ),
      ],
      ['Danh từ trừu tượng không luôn không đếm được: an idea, several hopes vẫn có thể đếm được.'],
      [
        err(
          'She lives in vietnam.',
          'She lives in Vietnam.',
          'Tên quốc gia là danh từ riêng, cần viết hoa.',
        ),
      ],
    ),
    s(
      'countability',
      'Countable and uncountable nouns',
      'Đếm được và không đếm được',
      'Danh từ đếm được có thể phân thành đơn vị riêng; danh từ không đếm được thường chỉ chất liệu, khái niệm hoặc tập hợp không được đếm trực tiếp trong nghĩa đang dùng.',
      [
        'a/an + singular countable N',
        'many/few + plural countable N',
        'much/little + uncountable N',
        'a piece of / an item of + uncountable N',
      ],
      [
        'Advice, information, furniture, equipment, luggage, homework, research thường không đếm được trong nghĩa thông dụng. Dùng a piece of advice, two items of furniture để nêu số lượng.',
        'Một từ đổi tính đếm được theo nghĩa: chicken là thịt gà hoặc một con gà; paper là vật liệu hoặc bài báo; coffee là thức uống hoặc một suất cà phê.',
      ],
      [
        ex(
          'Could you give me two pieces of advice?',
          'Bạn cho tôi hai lời khuyên được không?',
          'two pieces of advice',
        ),
        ex(
          'We ordered two coffees and some chicken.',
          'Chúng tôi gọi hai suất cà phê và một ít thịt gà.',
          'two coffees',
          'Coffees được hiểu là hai suất; chicken là thực phẩm.',
        ),
      ],
      [
        'News có -s nhưng thường dùng như danh từ không đếm được số ít. Không suy ra tính đếm được chỉ từ chữ -s.',
      ],
      [
        err(
          'I need an information.',
          'I need some information.',
          'Information không đếm trực tiếp; có thể nói a piece of information.',
        ),
      ],
      {
        table: {
          headers: ['Từ', 'Không đếm được', 'Đếm được theo nghĩa khác'],
          rows: [
            ['glass', 'thủy tinh', 'a glass: cái cốc'],
            ['experience', 'kinh nghiệm', 'an experience: trải nghiệm'],
            ['time', 'thời gian', 'three times: ba lần'],
            ['room', 'không gian', 'a room: căn phòng'],
            ['hair', 'tóc nói chung', 'a hair: một sợi tóc'],
          ],
        },
      },
    ),
    s(
      'plurals',
      'Singular and plural forms',
      'Số ít, số nhiều và bất quy tắc',
      'Phần lớn danh từ thêm -s; các tận cùng s, sh, ch, x, z thường thêm -es; phụ âm + y đổi thành -ies. Một số nhóm có biến đổi hoặc dạng đặc biệt cần học riêng.',
      [
        'book → books; watch → watches',
        'city → cities; boy → boys',
        'child → children; tooth → teeth; goose → geese',
      ],
      [
        'Một số từ -f/-fe đổi thành -ves như wife/wives, nhưng roof/roofs và belief/beliefs không đổi. Một số từ -o thêm -es như potato/potatoes, nhưng photo/photos.',
        'Sheep, deer, species có dạng số ít và nhiều giống nhau. Scissors, trousers, glasses thường dùng dạng số nhiều; a pair of scissors lấy động từ theo pair.',
      ],
      [
        ex('There are three sheep near the river.', 'Có ba con cừu gần sông.', 'three sheep'),
        ex(
          'This pair of trousers is too long.',
          'Chiếc quần dài này quá dài.',
          'pair of trousers',
          'Pair số ít nên dùng is.',
        ),
      ],
      [
        'Fish thường dùng như số nhiều; fishes có thể chỉ các loài cá. People thường là số nhiều của person; peoples chỉ các dân tộc.',
      ],
      [
        err(
          'Two childs are waiting.',
          'Two children are waiting.',
          'Child có số nhiều bất quy tắc children.',
        ),
      ],
      {
        table: {
          headers: ['Số ít', 'Số nhiều'],
          rows: [
            ['man / woman', 'men / women'],
            ['person', 'people'],
            ['foot / mouse', 'feet / mice'],
            ['analysis / criterion', 'analyses / criteria'],
            ['life / leaf', 'lives / leaves'],
          ],
        },
      },
    ),
    s(
      'possession-compounds',
      'Possessives and compound nouns',
      'Sở hữu và danh từ ghép',
      'Sở hữu có thể diễn đạt bằng apostrophe-s hoặc of. Danh từ ghép có một thành phần chính quyết định số nhiều.',
      [
        "singular N + 's; plural ending in -s + '",
        "irregular plural + 's",
        'sister-in-law → sisters-in-law',
      ],
      [
        'Dùng the student’s bag cho một sinh viên và the students’ bags cho nhiều sinh viên. Với đồ vật, of hoặc một cụm danh từ ghép có thể tự nhiên hơn tùy nghĩa.',
        'Một số danh từ ghép viết liền, cách hoặc có gạch nối. Phải nhận biết thành phần chính: toothbrushes nhưng passers-by.',
      ],
      [
        ex("The children's books are on the shelf.", 'Sách của bọn trẻ ở trên kệ.', "children's"),
        ex(
          'Her two sisters-in-law work here.',
          'Hai người chị/em dâu của cô ấy làm ở đây.',
          'sisters-in-law',
        ),
      ],
      [
        'Danh từ đứng trước danh từ khác thường ở dạng số ít: a shoe shop. Có ngoại lệ như a sports centre.',
      ],
      [
        err(
          'The childrens toys are new.',
          "The children's toys are new.",
          'Children đã là số nhiều bất quy tắc; thêm sở hữu ’s, không thêm s số nhiều.',
        ),
      ],
    ),
  ]),
  c('pronouns', 'Pronouns', 'Đại từ', [
    s(
      'personal-possessive',
      'Personal and possessive forms',
      'Nhân xưng và sở hữu',
      'Đại từ đổi hình thức theo vai trò chủ ngữ, tân ngữ hoặc sở hữu. Tính từ sở hữu (possessive determiner) cần danh từ; đại từ sở hữu đứng độc lập.',
      [
        'Subject pronoun + V',
        'V / preposition + object pronoun',
        'possessive determiner + N; possessive pronoun đứng độc lập',
      ],
      [
        'Tìm vị trí của từ trước khi chọn: she works, I saw her, her book, the book is hers.',
        'Trong chủ ngữ ghép dùng you and I; sau giới từ dùng you and me.',
      ],
      [
        ex(
          'She lent me her notes, but these are mine.',
          'Cô ấy cho tôi mượn ghi chú của cô ấy, nhưng những tờ này là của tôi.',
          'mine',
        ),
        ex(
          'The teacher spoke to Mai and me.',
          'Giáo viên nói chuyện với Mai và tôi.',
          'to Mai and me',
        ),
      ],
      ['Its là sở hữu của it; it’s là it is hoặc it has, không phải sở hữu.'],
      [err('This is hers book.', 'This is her book.', 'Trước book cần her; hers đứng độc lập.')],
      {
        table: {
          headers: ['Chủ ngữ', 'Tân ngữ', 'Sở hữu + N', 'Sở hữu độc lập', 'Phản thân'],
          rows: [
            ['I', 'me', 'my', 'mine', 'myself'],
            ['you', 'you', 'your', 'yours', 'yourself / yourselves'],
            ['he', 'him', 'his', 'his', 'himself'],
            ['she', 'her', 'her', 'hers', 'herself'],
            ['it', 'it', 'its', 'thường tránh dùng độc lập', 'itself'],
            ['we', 'us', 'our', 'ours', 'ourselves'],
            ['they', 'them', 'their', 'theirs', 'themselves'],
          ],
        },
      },
    ),
    s(
      'reflexive-reciprocal',
      'Reflexive and reciprocal pronouns',
      'Phản thân và tương hỗ',
      'Đại từ phản thân dùng khi hành động quay lại chính chủ thể hoặc để nhấn mạnh; đại từ tương hỗ diễn tả các bên tác động lẫn nhau.',
      [
        'S + V + reflexive pronoun',
        'by + reflexive = tự mình / một mình',
        'each other / one another',
      ],
      [
        'Dùng herself trong She hurt herself vì chủ thể và người bị thương là một. By ourselves nhấn mạnh tự làm mà không có trợ giúp.',
        'Each other và one another đều có thể dùng cho quan hệ tương hỗ; không cần tuyệt đối hóa một từ cho hai người, một từ cho nhiều người.',
      ],
      [
        ex(
          'We introduced ourselves to the class.',
          'Chúng tôi tự giới thiệu trước lớp.',
          'ourselves',
        ),
        ex(
          'The two classmates helped each other.',
          'Hai bạn cùng lớp giúp đỡ lẫn nhau.',
          'each other',
        ),
      ],
      [
        'Không tùy tiện dùng myself thay cho I/me để nghe trang trọng. Một số động từ sinh hoạt như wash/dress thường lược phản thân khi nghĩa rõ.',
      ],
      [
        err(
          'Myself will send the email.',
          'I will send the email myself.',
          'I làm chủ ngữ; myself ở cuối dùng nhấn mạnh.',
        ),
      ],
    ),
    s(
      'other-pronouns',
      'Demonstrative, indefinite and interrogative forms',
      'Chỉ định, bất định, nghi vấn và quan hệ',
      'This/that/these/those có thể thay cho người/vật đã xác định; someone, anyone, nobody chỉ tham chiếu không cụ thể; who, what, which mở câu hỏi; đại từ quan hệ nối mệnh đề bổ nghĩa.',
      [
        'this/that + singular reference; these/those + plural reference',
        'everyone / someone / nobody + singular V',
        'who / whom / whose / which / what',
      ],
      [
        'Động từ sau everyone thường số ít, nhưng có thể dùng they/their để tránh xác định giới tính: Everyone has their own style.',
        'Who hỏi người, whose hỏi sở hữu, which chọn trong phạm vi, what hỏi thông tin rộng hơn. Đại từ quan hệ được trình bày riêng ở chương Relative Clauses.',
      ],
      [
        ex('Those are my keys.', 'Những cái đó là chìa khóa của tôi.', 'Those'),
        ex('Someone has left their umbrella here.', 'Có người đã để quên ô ở đây.', 'Someone has'),
      ],
      ['Không dùng thêm not với nobody trong tiếng Anh chuẩn khi muốn diễn tả một lần phủ định.'],
      [
        err(
          'Nobody don’t know.',
          'Nobody knows.',
          'Nobody đã mang nghĩa phủ định và thường lấy động từ số ít.',
        ),
      ],
    ),
    s(
      'dummy-other',
      'It, there and other forms',
      'Chủ ngữ hình thức và nhóm other',
      'It dùng cho thời tiết/thời gian hoặc làm chủ ngữ hình thức; there giới thiệu sự tồn tại. Another, other, others và the other(s) khác nhau ở tính xác định và có/không có danh từ.',
      [
        'It + be + Adj + to V / that-clause',
        'There + be + N',
        'another + singular N; other + plural N; others đứng độc lập',
      ],
      [
        'Another là một người/vật khác hoặc thêm một; the other là phần còn lại xác định trong một cặp. Others thay other people/things; the others là những cái còn lại đã xác định.',
        'There không phải chủ ngữ mang nội dung như it; hình thức be cần phù hợp danh từ theo sau trong văn viết chuẩn.',
      ],
      [
        ex(
          'It is important to check your work.',
          'Kiểm tra bài làm là điều quan trọng.',
          'It is important',
        ),
        ex(
          'I have two pens. One is blue; the other is black.',
          'Tôi có hai bút. Một xanh, chiếc còn lại đen.',
          'the other',
        ),
      ],
      [
        'Other có thể đi sau a determiner khác: my other book. Another three days là thêm ba ngày, một cấu trúc mở rộng có thể gặp.',
      ],
      [
        err(
          'There is many reasons.',
          'There are many reasons.',
          'Reasons số nhiều nên dùng are trong văn viết chuẩn.',
        ),
      ],
    ),
  ]),
  c('articles', 'Articles', 'Mạo từ', [
    s(
      'indefinite',
      'A and an',
      'Mạo từ không xác định',
      'A/an giới thiệu một đối tượng thuộc loại nào đó mà người nghe chưa xác định riêng. Chọn a hay an theo âm ngay sau mạo từ, không theo chữ cái.',
      ['a + consonant sound + singular countable N', 'an + vowel sound + singular countable N'],
      [
        'Dùng a/an cho nghề nghiệp hoặc một thành viên bất kỳ của một loại. Nếu có tính từ đứng giữa, xét âm đầu của tính từ đó.',
        'Âm /j/ trong university là phụ âm; h trong hour, honest câm. Từ viết tắt xét cách đọc: an MP3 player nhưng a USB cable.',
      ],
      [
        ex('She is an honest researcher.', 'Cô ấy là một nhà nghiên cứu trung thực.', 'an honest'),
        ex(
          'I study at a university near home.',
          'Tôi học ở một trường đại học gần nhà.',
          'a university',
        ),
      ],
      ['Không dùng a/an trực tiếp trước danh từ số nhiều hay không đếm được.'],
      [
        err(
          'He gave me an useful tip.',
          'He gave me a useful tip.',
          'Useful bắt đầu bằng âm /j/, dùng a.',
        ),
      ],
    ),
    s(
      'definite-zero',
      'The and zero article',
      'Xác định và không mạo từ',
      'The cho biết người đọc/nghe có thể xác định đối tượng từ ngữ cảnh, sự đề cập trước đó hoặc tính duy nhất. Zero article thường dùng với số nhiều/không đếm được khi nói chung.',
      ['the + identifiable N', 'Ø + plural / uncountable N nói chung'],
      [
        'Đề cập đầu có thể dùng a, đề cập sau dùng the. So sánh nhất thường dùng the khi đứng trước danh từ; nhạc cụ thường dùng the trong cách diễn đạt học thuật thông dụng.',
        'Đối chiếu Water is essential (nước nói chung) và The water in this bottle (nước đã xác định).',
      ],
      [
        ex(
          'I bought a notebook. The notebook has a green cover.',
          'Tôi mua một quyển vở. Quyển vở đó có bìa xanh.',
          'The notebook',
        ),
        ex(
          'Students need sleep, but the students in this room need a break.',
          'Sinh viên cần ngủ, còn các sinh viên trong phòng này cần nghỉ giải lao.',
          'the students in this room',
        ),
      ],
      [
        'Không mặc định mọi danh từ có bổ nghĩa đều cần the: a student in my class vẫn có thể là một người chưa xác định.',
      ],
      [
        err(
          'The music helps everyone relax.',
          'Music helps everyone relax.',
          'Nếu nói về âm nhạc nói chung thì thường không dùng the; the music chỉ một nguồn nhạc cụ thể.',
        ),
      ],
    ),
    s(
      'names-institutions',
      'Names, geography and institutions',
      'Tên riêng, địa lý và thiết chế',
      'Phần lớn tên người, thành phố, quốc gia đơn, hồ và núi đơn không có the. Một số tên có dạng số nhiều hoặc từ chỉ thể chế dùng the. Chức năng của nơi chốn có thể ảnh hưởng mạo từ.',
      [
        'the United Kingdom / the United States',
        'the + rivers / seas / oceans / mountain ranges',
        'Ø + Lake + name; Ø + Mount + name',
      ],
      [
        'Dùng the Nile, the Pacific, the Alps nhưng Lake Victoria, Mount Fuji. Phương hướng có thể dùng the: in the east.',
        'Go to school thường nói đi học theo chức năng, go to the school nói đến tòa nhà cụ thể. In hospital (Anh–Anh, bệnh nhân) và in the hospital (phổ biến Anh–Mỹ) thể hiện khác biệt phương ngữ.',
      ],
      [
        ex('The sun rises in the east.', 'Mặt trời mọc ở phía đông.', 'in the east'),
        ex(
          'Her father went to the school to meet a teacher.',
          'Bố cô ấy đến trường để gặp giáo viên.',
          'the school',
        ),
      ],
      [
        'Tên riêng có ngoại lệ cần học như the Netherlands, the Philippines. Không suy ra toàn bộ quy tắc chỉ từ số lượng từ trong tên.',
      ],
      [
        err(
          'They crossed Pacific Ocean.',
          'They crossed the Pacific Ocean.',
          'Tên đại dương thường dùng the.',
        ),
      ],
      {
        table: {
          headers: ['A/an', 'The', 'Ø'],
          rows: [
            [
              'một đối tượng chưa xác định',
              'đối tượng xác định',
              'nói chung với số nhiều/chất liệu',
            ],
            ['a doctor / an hour', 'the doctor I met', 'Doctors help people.'],
            ['a university', 'the United Kingdom', 'Vietnam / Mount Fuji'],
          ],
        },
      },
    ),
  ]),
  c('determiners', 'Determiners', 'Từ hạn định', [
    s(
      'reference-determiners',
      'Demonstratives, possessives and interrogatives',
      'Xác định đối tượng',
      'Từ hạn định đứng ở đầu cụm danh từ, cho biết người nói chỉ vật nào, sở hữu của ai hoặc hỏi chọn vật gì. Thông thường không ghép hai từ hạn định trung tâm như the và my.',
      [
        'this / that + singular N',
        'these / those + plural N',
        'my / your / whose / which / what + N',
      ],
      [
        'This/these thường chỉ gần; that/those thường chỉ xa về không gian hoặc diễn ngôn. Chọn dạng theo số của danh từ.',
        'Whose book hỏi chủ sở hữu; which book hỏi lựa chọn trong nhóm. My book và the book đúng, còn the my book không phải cấu trúc chuẩn.',
      ],
      [
        ex('These exercises are useful.', 'Những bài tập này hữu ích.', 'These exercises'),
        ex('Whose notebook is this?', 'Đây là vở của ai?', 'Whose notebook'),
      ],
      ['Có thể kết hợp với từ chỉ lượng ở vị trí trước: all my notes, both these books.'],
      [err('This books are new.', 'These books are new.', 'Books số nhiều cần these.')],
    ),
    s(
      'distribution',
      'Each, every, either, neither, both and all',
      'Phân phối và phạm vi',
      'Each nhìn từng cá thể; every nhấn mạnh toàn bộ các thành viên qua từng cá thể. Either/neither xét hai lựa chọn; both xét cả hai; all xét toàn bộ một tập hoặc lượng.',
      [
        'each / every + singular countable N + singular V',
        'either / neither + singular N',
        'both + plural N; all + plural / uncountable N',
      ],
      [
        'Every thường nói một tập ít nhất ba thành viên; each có thể dùng cho hai hoặc nhiều hơn. Either là một trong hai, neither là không bên nào.',
        'Each of/both of/all of thường đứng trước đại từ tân ngữ hoặc cụm danh từ đã xác định. All có thể dùng trực tiếp với danh từ không đếm được.',
      ],
      [
        ex(
          'Each student has a different plan.',
          'Mỗi sinh viên có một kế hoạch khác nhau.',
          'Each student has',
        ),
        ex(
          'Both of these methods work.',
          'Cả hai phương pháp này đều hiệu quả.',
          'Both of these methods',
        ),
      ],
      [
        'Neither of + plural N thường dùng động từ số ít trong văn phong trang trọng; số nhiều cũng xuất hiện trong giao tiếp.',
      ],
      [
        err(
          'Every students need a ticket.',
          'Every student needs a ticket.',
          'Every + danh từ số ít, động từ số ít.',
        ),
      ],
    ),
    s(
      'negative-additional',
      'No, none, other and another',
      'Phủ định và bổ sung',
      'No đứng trực tiếp trước danh từ. None thay cho danh từ đã được hiểu, có thể kết hợp of. Other/another mở thêm lựa chọn; cần phân biệt vị trí hạn định với vị trí đại từ.',
      [
        'no + N; none of + definite plural / uncountable NP',
        'another + singular N; other + plural N',
        'the other + singular N; the other(s) = phần còn lại xác định',
      ],
      [
        'None of the money đi với số ít; none of the students có thể đi với số ít hoặc nhiều theo ý nghĩa và văn phong.',
        'Another lesson là một bài khác; other lessons là những bài khác; the other lesson là bài còn lại đã xác định.',
      ],
      [
        ex(
          'There is no milk, but there are other drinks.',
          'Không có sữa nhưng có những đồ uống khác.',
          'no milk',
        ),
        ex(
          'None of the information is reliable.',
          'Không thông tin nào đáng tin cậy.',
          'None of the information is',
        ),
      ],
      [
        'Không dùng none students. Với danh từ đếm được số ít, no cũng có thể nhấn mạnh hoàn toàn không có: no chance.',
      ],
      [
        err(
          'None books are missing.',
          'No books are missing.',
          'None là đại từ; trước books dùng no hoặc none of the books.',
        ),
      ],
    ),
  ]),
  c('quantifiers', 'Quantifiers', 'Lượng từ', [
    s(
      'much-many',
      'Much, many and broad quantity',
      'Lượng nhiều và tính đếm được',
      'Many đi với danh từ đếm được số nhiều; much với không đếm được. A lot of, lots of, plenty of dùng được với cả hai nhóm, nhưng vẫn phải chia động từ theo danh từ chính.',
      [
        'many + plural N; much + uncountable N',
        'a lot of / lots of / plenty of + plural or uncountable N',
        'too many + plural N; too much + uncountable N',
      ],
      [
        'Much/many phổ biến trong câu hỏi và phủ định; a lot of thường tự nhiên hơn trong câu khẳng định đời thường. Too much/many chỉ vượt nhu cầu, không chỉ đơn thuần là nhiều.',
        'Several dùng với danh từ đếm được số nhiều; enough là đủ so với mục tiêu, đứng trước danh từ.',
      ],
      [
        ex('How much information do you need?', 'Bạn cần bao nhiêu thông tin?', 'much information'),
        ex(
          'There are too many tabs open, but not enough memory.',
          'Có quá nhiều tab đang mở nhưng không đủ bộ nhớ.',
          'too many tabs',
        ),
      ],
      [
        'Much còn bổ nghĩa so sánh hơn: much better. Khi đó nó không phải từ hạn định trước danh từ.',
      ],
      [err('We have much books.', 'We have many books.', 'Books đếm được số nhiều.')],
    ),
    s(
      'small-quantity',
      'Few, a few, little and a little',
      'Lượng ít và sắc thái',
      'Few/little nhấn mạnh thiếu hoặc gần như không; a few/a little nhìn phần còn có theo hướng tích cực. Dạng có a không chỉ đơn giản là khác số lượng.',
      ['few / a few + plural countable N', 'little / a little + uncountable N'],
      [
        'Dựa vào ngữ cảnh: a few friends nên không cô đơn, few friends nên khó tìm người giúp. Với không đếm được thay bằng little/a little.',
        'Only a few/a little vẫn có thể nhấn mạnh ít; quite a few lại có nghĩa khá nhiều.',
      ],
      [
        ex(
          'I have a few friends here, so I feel welcome.',
          'Tôi có vài người bạn ở đây nên cảm thấy được chào đón.',
          'a few friends',
        ),
        ex(
          'There is little time left; we must hurry.',
          'Còn rất ít thời gian; chúng ta phải nhanh lên.',
          'little time',
        ),
      ],
      [
        'Đừng dùng a little với danh từ số nhiều đếm được. Little cũng có thể là tính từ chỉ nhỏ, như a little child.',
      ],
      [
        err(
          'There are a little apples left.',
          'There are a few apples left.',
          'Apples đếm được số nhiều, cần a few.',
        ),
      ],
      {
        table: {
          headers: ['', 'Đếm được số nhiều', 'Không đếm được'],
          rows: [
            ['thiếu / hầu như không', 'few', 'little'],
            ['còn một ít', 'a few', 'a little'],
          ],
        },
      },
    ),
    s(
      'some-any-most',
      'Some, any, most and of',
      'Không xác định và phần của tập',
      'Some thường gặp trong khẳng định và lời mời/yêu cầu mong có đáp án đồng ý; any trong phủ định/câu hỏi trung tính, hoặc nghĩa bất kỳ. Of liên kết lượng từ với một tập đã xác định.',
      [
        'some / any + plural or uncountable N',
        'most + N; most of + the / these / my + N',
        'all (of) + definite NP; all of + object pronoun',
      ],
      [
        'Most students nói đa số sinh viên nói chung; most of the students nói đa số trong nhóm đã nêu. All students và all the students khác phạm vi tham chiếu.',
        'Any book nghĩa bất kỳ quyển nào, nên any không chỉ dùng trong câu phủ định.',
      ],
      [
        ex('Would you like some tea?', 'Bạn có muốn dùng trà không?', 'some tea'),
        ex(
          'Most of my classmates take notes; all of them revise weekly.',
          'Đa số bạn cùng lớp tôi ghi chú; tất cả họ ôn hằng tuần.',
          'Most of my classmates',
        ),
      ],
      ['Không dùng most of students; cần most students hoặc most of the students.'],
      [err('Most of people agree.', 'Most people agree.', 'Không có nhóm xác định sau of; bỏ of.')],
    ),
    s(
      'number-less',
      'A number of, the number of, less and fewer',
      'Số lượng và hòa hợp',
      'A number of có nghĩa một số/nhiều, hướng vào các thành viên nên đi với động từ số nhiều. The number of nói con số nên đi với số ít.',
      [
        'a number of + plural N + plural V',
        'the number of + plural N + singular V',
        'fewer + countable plural; less + uncountable',
      ],
      [
        'Trong bài viết trang trọng, dùng fewer errors và less time. Less cũng thường dùng với số đo, tiền, khoảng cách như less than ten kilometres.',
        'Các cụm a great deal of/a large amount of thường nhận danh từ không đếm được; a large number of nhận số nhiều đếm được.',
      ],
      [
        ex('A number of students are absent.', 'Một số sinh viên vắng mặt.', 'are'),
        ex('The number of mistakes is falling.', 'Số lỗi đang giảm.', 'is falling'),
      ],
      ['Số nhiều gần động từ không luôn là chủ ngữ chính; tìm head noun trước khi chia.'],
      [
        err(
          'The number of visitors are rising.',
          'The number of visitors is rising.',
          'Chủ ngữ chính là the number, không phải visitors.',
        ),
      ],
    ),
  ]),
  c('adjectives', 'Adjectives', 'Tính từ', [
    s(
      'adjective-positions',
      'Attributive and predicative adjectives',
      'Vị trí và chức năng',
      'Tính từ mô tả đặc điểm hoặc trạng thái. Attributive adjectives nằm trước danh từ; predicative adjectives theo sau động từ nối như be, seem, become, look, smell khi diễn tả trạng thái.',
      ['Adj + N', 'S + linking V + Adj', 'indefinite pronoun + Adj'],
      [
        'Dùng happy sau looks khi nói cô ấy trông vui; dùng carefully sau looks at khi diễn tả cách nhìn. Sau something/anything thường đặt tính từ phía sau.',
        'Một số tính từ hạn chế vị trí: asleep/afraid thường sau động từ; former chỉ ở trước danh từ trong nghĩa trước đây.',
      ],
      [
        ex('The soup smells delicious.', 'Món súp có mùi thơm ngon.', 'smells delicious'),
        ex('We need something useful.', 'Chúng ta cần một thứ hữu ích.', 'something useful'),
      ],
      [
        'Động từ smell/taste/look có cả cách dùng động từ nối lẫn hành động; ngữ cảnh quyết định loại từ.',
      ],
      [
        err(
          'She seems happily.',
          'She seems happy.',
          'Seems nối chủ ngữ với trạng thái, cần tính từ.',
        ),
      ],
    ),
    s(
      'ed-ing-gradability',
      '-ed, -ing and gradability',
      'Cảm xúc và mức độ',
      'Tính từ -ing thường mô tả yếu tố gây cảm xúc; -ed mô tả trạng thái chịu tác động. Tính từ phân cấp có thể tăng giảm, còn một số tính từ mang nghĩa cực hạn thường kết hợp từ tăng cường khác.',
      [
        '-ing = gây tác động; -ed = chịu tác động',
        'very + gradable Adj; absolutely + extreme Adj (thường gặp)',
      ],
      [
        'Bored là cảm thấy chán, boring là gây chán. Không đồng nhất -ed với người và -ing với vật: a boring person vẫn là người gây chán.',
        'Very good và absolutely excellent thường tự nhiên hơn very excellent. Khả năng phân cấp có thể thay đổi theo nghĩa và dụng ý.',
      ],
      [
        ex(
          'The instructions were confusing, so we felt confused.',
          'Hướng dẫn khó hiểu nên chúng tôi thấy bối rối.',
          'confusing',
        ),
        ex(
          'The exhausted runner looked tired but relieved.',
          'Người chạy kiệt sức trông mệt nhưng nhẹ nhõm.',
          'relieved',
        ),
      ],
      ['Một số tính từ -ed không diễn tả cảm xúc, ví dụ a broken window.'],
      [
        err(
          'I am boring with this lesson.',
          'I am bored with this lesson.',
          'Nói trạng thái cảm thấy chán, không phải gây chán.',
        ),
      ],
    ),
    s(
      'order-compounds',
      'Adjective order and compounds',
      'OSASCOMP và tính từ ghép',
      'Khi nhiều tính từ cùng mô tả một danh từ, trật tự phổ biến là ý kiến, kích thước, tuổi, hình dáng, màu, xuất xứ, chất liệu, mục đích. Đây là xu hướng tự nhiên, không phải luật bất biến cho mọi ngữ cảnh.',
      [
        'Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose → N',
        'number + singular unit + N (compound modifier)',
      ],
      [
        'Trong bài tập thường theo OSASCOMP; thực tế người viết có thể đổi trật tự để nhấn mạnh hoặc theo cụm cố định. Tính từ đồng đẳng có thể nối bằng and/dấu phẩy.',
        'Tính từ ghép trước danh từ thường có gạch nối: a five-year-old child, a well-known writer. Đơn vị trong cụm số đo không thêm -s.',
      ],
      [
        ex(
          'They bought a beautiful small wooden table.',
          'Họ mua một chiếc bàn gỗ nhỏ đẹp.',
          'beautiful small wooden',
        ),
        ex('We joined a two-hour workshop.', 'Chúng tôi tham gia hội thảo hai giờ.', 'two-hour'),
      ],
      ['Khi sau be, cấu trúc số đo thường dùng dạng số nhiều: The workshop is two hours long.'],
      [
        err(
          'It is a five-years-old building.',
          'It is a five-year-old building.',
          'Trong tính từ ghép, year ở dạng số ít.',
        ),
      ],
    ),
    s(
      'adjective-patterns',
      'Adjective complements',
      'Bổ ngữ của tính từ',
      'Một số tính từ cần giới từ, to-infinitive hoặc that-clause để hoàn thành ý nghĩa. Học theo cụm thay vì dịch giới từ từng từ.',
      [
        'Adj + preposition + N / V-ing',
        'It + be + Adj + (for/of + O) + to V',
        'S + be + Adj + that-clause',
      ],
      [
        'For thường nêu người thực hiện hành động; of thường đánh giá phẩm chất qua hành động: kind of you.',
        'Các cụm quen thuộc: interested in, good at, responsible for, proud of, similar to, different from, worried about, pleased with.',
      ],
      [
        ex('It was kind of you to help us.', 'Bạn thật tốt khi giúp chúng tôi.', 'kind of you'),
        ex(
          'She is good at explaining difficult ideas.',
          'Cô ấy giỏi giải thích những ý khó.',
          'good at explaining',
        ),
      ],
      [
        'Một số giới từ có biến thể theo nghĩa/phương ngữ; không suy diễn một giới từ dùng cho mọi tính từ.',
      ],
      [
        err(
          'He is interested on music.',
          'He is interested in music.',
          'Cụm cố định interested in.',
        ),
      ],
    ),
  ]),
  c('adverbs', 'Adverbs', 'Trạng từ', [
    s(
      'adverb-types',
      'Manner, frequency, time, place and degree',
      'Các loại trạng từ',
      'Trạng từ cho biết cách thức, tần suất, thời gian, nơi chốn, mức độ hoặc thái độ của người nói đối với cả câu.',
      [
        'V + object + manner Adv',
        'frequency Adv + main V; be + frequency Adv',
        'degree Adv + Adj / Adv',
      ],
      [
        'Trạng từ tần suất thường trước động từ chính nhưng sau be; với trợ động từ thường nằm sau trợ động từ đầu tiên. Trạng từ cách thức thường sau tân ngữ, không chen giữa động từ và tân ngữ.',
        'Time/place có thể di chuyển để nhấn mạnh. Sentence adverbs như fortunately, probably, frankly thể hiện đánh giá hoặc mức chắc chắn.',
      ],
      [
        ex(
          'She usually checks her answers carefully.',
          'Cô ấy thường kiểm tra đáp án cẩn thận.',
          'usually',
        ),
        ex(
          'Fortunately, the library is open today.',
          'May mắn là thư viện hôm nay mở cửa.',
          'Fortunately',
        ),
      ],
      [
        'Always với tiếp diễn có thể biểu lộ thái độ về hành động lặp lại: He is always interrupting.',
      ],
      [
        err(
          'She speaks fluently English.',
          'She speaks English fluently.',
          'Không đặt trạng từ cách thức giữa speaks và tân ngữ English.',
        ),
      ],
    ),
    s(
      'adverb-formation',
      'Formation and irregular adverbs',
      'Cách tạo và bất quy tắc',
      'Nhiều trạng từ cách thức hình thành bằng Adj + -ly, nhưng cần điều chỉnh chính tả. Một số giữ nguyên dạng hoặc có dạng bất quy tắc.',
      [
        'quick → quickly; happy → happily',
        'gentle → gently; basic → basically',
        'good → well; fast → fast',
      ],
      [
        'Phụ âm + y thường đổi y thành i trước -ly; -le thường đổi thành -ly; nhiều từ -ic thêm -ally.',
        'Good là tính từ; well thường là trạng từ, nhưng well có thể làm tính từ nghĩa khỏe. Friendly là tính từ; dùng in a friendly way để mô tả cách thức.',
      ],
      [
        ex('He plays the piano well.', 'Anh ấy chơi piano giỏi.', 'well'),
        ex(
          'She welcomed us in a friendly way.',
          'Cô ấy đón chúng tôi một cách thân thiện.',
          'in a friendly way',
        ),
      ],
      ['Không tạo fastly. Một số từ có cùng dạng Adj/Adv như early, late, hard.'],
      [
        err(
          'He is a well student.',
          'He is a good student.',
          'Khi đánh giá năng lực sinh viên trước danh từ, dùng good; well có thể mang nghĩa khỏe trong ngữ cảnh khác.',
        ),
      ],
    ),
    s(
      'confusing-adverbs',
      'Hard/hardly, late/lately and others',
      'Các cặp dễ nhầm',
      'Thêm -ly không luôn chỉ đổi từ loại; có thể đổi hẳn nghĩa. Cần học cặp trong ngữ cảnh.',
      [
        'work hard ≠ hardly work',
        'arrive late ≠ have been busy lately',
        'stand near ≠ nearly finish',
        'fly high ≠ think highly of',
      ],
      [
        'Hard là chăm chỉ/mạnh, hardly là hầu như không. Late là muộn; lately là gần đây và thường kết hợp hoàn thành. Near là gần vị trí; nearly là gần đạt mức.',
        'High có thể nói độ cao vật lý; highly thường mang nghĩa trừu tượng như highly skilled, highly recommended.',
      ],
      [
        ex(
          'She works hard, but she hardly complains.',
          'Cô ấy làm việc chăm chỉ nhưng hầu như không phàn nàn.',
          'hardly complains',
        ),
        ex(
          'The exam is nearly over, and my friend is sitting near me.',
          'Bài thi gần kết thúc và bạn tôi ngồi gần tôi.',
          'nearly over',
        ),
      ],
      ['Hardly đã có nghĩa phủ định, thường không thêm not với cùng mục đích.'],
      [
        err(
          'I have not hardly slept.',
          'I have hardly slept.',
          'Tránh hai dấu phủ định khi muốn nói gần như chưa ngủ.',
        ),
      ],
      {
        table: {
          headers: ['Dạng', 'Nghĩa', 'Ví dụ ngắn'],
          rows: [
            ['hard / hardly', 'chăm chỉ / hầu như không', 'study hard / hardly study'],
            ['late / lately', 'muộn / gần đây', 'arrive late / seen lately'],
            ['near / nearly', 'gần vị trí / gần như', 'sit near / nearly ready'],
            ['high / highly', 'độ cao / mức đánh giá', 'fly high / highly useful'],
          ],
        },
      },
    ),
  ]),
  c('comparisons', 'Comparisons', 'So sánh', [
    s(
      'equality',
      'Equality and inequality',
      'So sánh bằng và không bằng',
      'As...as đặt hai đối tượng ngang mức theo một đặc điểm. Not as/so...as biểu thị mức thấp hơn; so trong mẫu này chủ yếu ở phủ định.',
      [
        'as + Adj / Adv + as',
        'not as / so + Adj / Adv + as',
        'as much + uncountable N + as; as many + plural N + as',
      ],
      [
        'Giữ nguyên tính từ/trạng từ, không dùng dạng hơn giữa hai as. Với danh từ, thêm much/many theo tính đếm được.',
        'Có thể bổ sung twice/three times để so sánh tỉ lệ, nhưng phải đảm bảo dữ kiện thực tế hỗ trợ ý nghĩa.',
      ],
      [
        ex(
          'This lesson is as useful as the previous one.',
          'Bài này hữu ích như bài trước.',
          'as useful as',
        ),
        ex(
          'I do not have as much time as you.',
          'Tôi không có nhiều thời gian bằng bạn.',
          'as much time as',
        ),
      ],
      ['Than không thay cho as ở vế thứ hai của so sánh bằng.'],
      [
        err(
          'She runs as faster as me.',
          'She runs as fast as me.',
          'Giữa as...as dùng dạng gốc fast.',
        ),
      ],
    ),
    s(
      'comparative-superlative',
      'Comparatives and superlatives',
      'So sánh hơn và nhất',
      'So sánh hơn đối chiếu hai mức; so sánh nhất đặt một đối tượng ở mức cao/thấp nhất trong tập. Dạng ngắn thường -er/-est; dạng dài thường more/most.',
      [
        'short Adj + -er + than; the + short Adj + -est',
        'more / less + long Adj or Adv + than',
        'the most / least + long Adj + N',
      ],
      [
        'Tận cùng e thêm -r/-st; phụ âm+y đổi -ier/-iest; nhiều từ CVC trọng âm phù hợp gấp phụ âm. Tính từ hai âm tiết có thể chấp nhận hơn một dạng, như cleverer/more clever.',
        'Trạng từ dài như carefully dùng more carefully; fast có faster. One of the best students cần danh từ số nhiều vì chọn một trong nhóm.',
      ],
      [
        ex(
          'This route is safer than the old one.',
          'Tuyến này an toàn hơn tuyến cũ.',
          'safer than',
        ),
        ex(
          'She is one of the most careful drivers I know.',
          'Cô ấy là một trong những tài xế cẩn thận nhất tôi biết.',
          'one of the most careful drivers',
        ),
      ],
      [
        'Good/well → better/best; bad/badly → worse/worst; far → farther/further tùy nghĩa. Không ghép more với -er.',
      ],
      [err('This is more easier.', 'This is easier.', 'Không đánh dấu so sánh hơn hai lần.')],
      {
        table: {
          headers: ['Gốc', 'Hơn', 'Nhất'],
          rows: [
            ['big', 'bigger', 'biggest'],
            ['happy', 'happier', 'happiest'],
            ['carefully', 'more carefully', 'most carefully'],
            ['good / well', 'better', 'best'],
            ['bad / badly', 'worse', 'worst'],
          ],
        },
      },
    ),
    s(
      'degree-change',
      'Modifiers, double and progressive comparisons',
      'Mức độ và so sánh tăng tiến',
      'So sánh hơn có thể được tăng/giảm mức bằng much, far, a little, a bit. Comparative and comparative mô tả biến đổi; the...the diễn tả hai mức liên hệ nhau.',
      [
        'much / far / a lot / slightly + comparative',
        '-er and -er; more and more + long Adj',
        'the + comparative + clause, the + comparative + clause',
      ],
      [
        'Dùng colder and colder nhưng more and more interesting, không lặp more interesting and more interesting trong mẫu tra cứu cơ bản.',
        'The harder you work, the more confident you become diễn tả một mức thay đổi cùng mức khác, không phải hai so sánh nhất.',
      ],
      [
        ex(
          'The instructions are getting clearer and clearer.',
          'Hướng dẫn ngày càng rõ.',
          'clearer and clearer',
        ),
        ex(
          'The more carefully you read, the fewer errors you make.',
          'Bạn càng đọc kỹ thì càng mắc ít lỗi.',
          'the fewer errors',
        ),
      ],
      [
        'Very thường không bổ nghĩa trực tiếp so sánh hơn: very better không chuẩn, dùng much better.',
      ],
      [
        err(
          'The more you practise, better you get.',
          'The more you practise, the better you get.',
          'Cần the ở cả hai vế của cấu trúc so sánh kép.',
        ),
      ],
    ),
  ]),
];
