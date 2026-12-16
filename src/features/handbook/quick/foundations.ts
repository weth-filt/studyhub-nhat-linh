import { q, t } from './types';

export const quickFoundations = [
  q(
    'word-classes',
    'Nhìn vị trí → xác định chức năng → kiểm tra nghĩa.',
    { 'major-classes': [0, 1], 'function-words': [0], 'position-affixes': [0, 1, 2] },
    [
      'Sau a/an/the, tìm danh từ trung tâm; giữa mạo từ và danh từ có thể có tính từ.',
      'Tính từ thường mô tả danh từ/chủ ngữ; trạng từ có thể bổ nghĩa cho động từ, tính từ hoặc trạng từ khác.',
      'Giới từ thường nhận cụm danh từ, đại từ tân ngữ hoặc V-ing. Kiểm tra cả cụm, không chỉ từ sát chỗ trống.',
    ],
    [
      'Hậu tố chỉ gợi ý: friendly/lovely/lonely thường là tính từ, fast vừa Adj vừa Adv.',
      'Một từ có thể nhiều từ loại: work là N hoặc V; xác định chức năng trong câu.',
    ],
    [
      t(
        'Nhận diện chỗ trống',
        ['Mẫu thường gặp', 'Cần kiểm tra', 'Ví dụ'],
        [
          [
            'a/an/the + (Adj) + N',
            'Tìm danh từ trung tâm, không mặc định từ ngay sau mạo từ là N',
            'a useful book',
          ],
          ['my/your/her… + (Adj) + N', 'Từ sở hữu đứng trước cụm danh từ', 'her new idea'],
          ['linking V + Adj', 'Mô tả chủ ngữ', 'The soup smells good.'],
          ['Adv + Adj / Adv', 'Bổ nghĩa mức độ/cách thức', 'very useful; quite slowly'],
          ['action V (+ O) + Adv', 'Mô tả cách thực hiện hành động', 'She speaks clearly.'],
          ['preposition + N/pronoun/V-ing', 'To có thể là giới từ', 'interested in learning'],
        ],
      ),
    ],
    [
      ['major-classes', 0],
      ['position-affixes', 1],
    ],
    ['từ loại', 'word form', 'noun adjective adverb verb'],
  ),
  q(
    'sentence-structure',
    'Tìm chủ ngữ và động từ đã chia trước khi chọn cấu trúc.',
    { elements: [0, 1, 2, 3, 4], 'clause-types': [0, 1] },
    [
      'Khoanh động từ đã chia; tìm người/vật làm chủ ngữ của động từ đó.',
      'Phân biệt tân ngữ O nhận tác động và bổ ngữ C mô tả/định danh S hoặc O.',
      'Nếu nối hai mệnh đề độc lập, kiểm tra liên từ hoặc dấu chấm/chấm phẩy.',
    ],
    [
      'Không coi mọi từ sau động từ là tân ngữ: She is tired có tired là bổ ngữ.',
      'Because + S + V thường chưa đủ thành câu đứng riêng trong bài viết trang trọng.',
    ],
    [
      t(
        'Động từ quyết định mẫu câu',
        ['Loại', 'Mẫu', 'Ví dụ'],
        [
          ['Nội động từ', 'S + V', 'Birds fly.'],
          ['Ngoại động từ', 'S + V + O', 'Linh reads books.'],
          ['Động từ nối', 'S + V + C', 'The room feels warm.'],
          ['Hai tân ngữ', 'S + V + IO + DO', 'She gave me a pen.'],
          ['Bổ ngữ tân ngữ', 'S + V + O + C', 'They made me happy.'],
        ],
      ),
    ],
    [
      ['elements', 0],
      ['sentence-types', 0],
    ],
    ['subject verb object complement clause'],
  ),
  q(
    'nouns',
    'Xác định nghĩa đếm được hay không đếm được trước khi thêm mạo từ/số nhiều.',
    { countability: [0, 1, 2, 3], plurals: [0, 1, 2] },
    [
      'Ở nghĩa không đếm được: không thêm s/es, không đặt a/an trực tiếp; dùng some/much/a little hoặc đơn vị đếm.',
      'Muốn đếm lượng: a piece of advice; two pieces of furniture. Đơn vị piece nhận số nhiều.',
      'Danh từ thay đổi tính đếm được theo nghĩa; đọc ngữ cảnh trước khi loại phương án.',
    ],
    [
      'Advices, an information, furnitures, luggages sai trong nghĩa thông thường được nêu ở đây.',
      'News có -s nhưng thường dùng V số ít; work/research ở nghĩa công việc/nghiên cứu nói chung không đếm được. A work of art là một tác phẩm.',
    ],
    [
      t(
        'Không đếm được thường gặp',
        ['Từ cần nhớ', 'Cách dùng'],
        [
          [
            'advice, information, furniture, luggage, equipment, knowledge',
            'some advice; much information; a piece of furniture',
          ],
          [
            'money, news, homework, traffic, bread, research, work, progress',
            'some homework; a loaf of bread; make progress',
          ],
        ],
      ),
      t(
        'Số nhiều bất quy tắc',
        ['Số ít', 'Số nhiều'],
        [
          ['man / woman', 'men / women'],
          ['child / person', 'children / people'],
          ['foot / tooth', 'feet / teeth'],
          ['mouse / sheep', 'mice / sheep'],
        ],
      ),
      t(
        'Đổi nghĩa → đổi tính đếm được',
        ['Từ', 'Không đếm được', 'Đếm được'],
        [
          ['paper', 'giấy: some paper', 'bài báo/tờ báo: a paper'],
          ['chicken', 'thịt gà: some chicken', 'con gà: a chicken'],
          ['experience', 'kinh nghiệm: much experience', 'trải nghiệm: an experience'],
          ['work', 'công việc: much work', 'tác phẩm: a work of art'],
        ],
      ),
    ],
    [
      ['countability', 0],
      ['plurals', 1],
    ],
    ['advice advices information furniture luggage news research work progress'],
  ),
  q(
    'pronouns',
    'Xác định vai trò: chủ ngữ, tân ngữ, trước danh từ hay thay cụm sở hữu.',
    { 'personal-possessive': [0, 1, 2], 'reflexive-reciprocal': [0, 1], 'dummy-other': [2] },
    [
      'Chủ ngữ dùng I/he/she/we/they; cần tân ngữ sau V/giới từ dùng me/him/her/us/them.',
      'My/your/her… cần danh từ phía sau; mine/yours/hers… thay cả cụm sở hữu.',
      'Đại từ phản thân thường chỉ lại chủ ngữ: She taught herself.',
    ],
    [
      'Its là từ hạn định sở hữu; không dùng its đứng độc lập như mine trong mẫu cơ bản. It’s = it is/it has.',
      'You số ít dùng yourself; you số nhiều dùng yourselves. Others không có danh từ ngay sau.',
    ],
    [
      t(
        'Bảng đại từ',
        ['Chủ ngữ', 'Tân ngữ', 'Trước N', 'Sở hữu độc lập', 'Phản thân'],
        [
          ['I', 'me', 'my', 'mine', 'myself'],
          ['you (ít)', 'you', 'your', 'yours', 'yourself'],
          ['he', 'him', 'his', 'his', 'himself'],
          ['she', 'her', 'her', 'hers', 'herself'],
          ['it', 'it', 'its', '— (không dùng độc lập thông thường)', 'itself'],
          ['we', 'us', 'our', 'ours', 'ourselves'],
          ['you (nhiều)', 'you', 'your', 'yours', 'yourselves'],
          ['they', 'them', 'their', 'theirs', 'themselves'],
        ],
      ),
      t(
        'Nhóm other',
        ['Mẫu', 'Nghĩa / ví dụ'],
        [
          ['another + N số ít', 'một cái/người khác: another book'],
          ['other + N số nhiều', 'những cái khác: other books'],
          ['others', 'những cái/người khác, đứng độc lập: Some stayed; others left.'],
          ['the other (+ N)', 'cái/người còn lại xác định: the other hand'],
          ['the others', 'những cái/người còn lại xác định: The others are here.'],
        ],
      ),
    ],
    [
      ['personal-possessive', 0],
      ['dummy-other', 1],
    ],
    ['my mine her hers its yourself yourselves other another'],
  ),
  q(
    'articles',
    'Âm đọc → loại danh từ → đối tượng đã xác định hay chưa.',
    { indefinite: [0, 1], 'definite-zero': [0, 1], 'names-institutions': [0, 1, 2] },
    [
      'A/an đi trực tiếp với danh từ đếm được số ít chưa xác định; chọn theo âm đầu của từ đi sau.',
      'The khi người nghe xác định được đối tượng, hoặc theo mẫu tên riêng/cấu trúc cụ thể.',
      'Danh từ số nhiều/không đếm được nói chung thường không có mạo từ.',
    ],
    [
      'An university sai vì university bắt đầu bằng âm /j/; an hour đúng vì h câm.',
      'Không học máy móc “trước mọi tên riêng đều bỏ the”; the USA, the UK, the Pacific là các mẫu cần nhớ.',
    ],
    [
      t(
        'Âm đọc dễ nhầm',
        ['A', 'An'],
        [['a university; a European; a useful book', 'an hour; an honest man']],
      ),
      t(
        'The hay không mạo từ?',
        ['Thường có the', 'Thường không mạo từ khi nói chung'],
        [
          ['the sun; the moon; the east; the west', 'English (ngôn ngữ); mathematics (môn học)'],
          ['the first; the best; the rich', 'football (môn thể thao); Books are useful.'],
          ['the USA; the UK; the Pacific', 'Water is essential.'],
          ['play the piano (mẫu học phổ biến)', 'play football'],
        ],
      ),
    ],
    [
      ['indefinite', 0],
      ['definite-zero', 1],
    ],
    ['an hour honest university European useful in the east'],
  ),
  q(
    'determiners',
    'Từ hạn định quyết định phạm vi và dạng danh từ theo sau.',
    {
      'reference-determiners': [0, 1, 2],
      distribution: [0, 1, 2],
      'negative-additional': [0, 1, 2],
    },
    [
      'This/that chọn danh từ số ít; these/those chọn số nhiều.',
      'Each/every + N đếm được số ít → thường dùng V số ít; both + N số nhiều.',
      'Phân biệt no + N và none of + cụm đã xác định: no students / none of the students.',
    ],
    [
      'Không ghép the my book trong mẫu thông thường; dùng my book.',
      'Every không đứng độc lập thay đại từ; each có thể đứng độc lập. All có thể đi với N không đếm được.',
    ],
    [
      t(
        'Phạm vi dễ nhầm',
        ['Cấu trúc', 'Ghi nhớ / ví dụ'],
        [
          ['each/every + N số ít', 'Every student has a card.'],
          ['either/neither + N số ít', 'Either answer is acceptable.'],
          ['both + N số nhiều', 'Both answers are correct.'],
          ['all + N số nhiều/không đếm được', 'All students are ready. All water is tested.'],
        ],
      ),
    ],
    [
      ['distribution', 0],
      ['negative-additional', 1],
    ],
    ['each every either neither both all none'],
  ),
  q(
    'quantifiers',
    'Nhìn danh từ phía sau trước, rồi kiểm tra ý nghĩa số lượng.',
    {
      'much-many': [0, 1, 2],
      'small-quantity': [0, 1],
      'some-any-most': [1, 2],
      'number-less': [0, 1, 2],
    },
    [
      'N đếm được số nhiều: many, (a) few, several. N không đếm được: much, (a) little.',
      'Few/little thường hàm ý thiếu; a few/a little có một ít, thường tích cực hơn.',
      'Some/any/a lot of dùng với số nhiều hoặc không đếm được. Some còn dùng trong lời mời/đề nghị; any có thể mang nghĩa bất kỳ.',
    ],
    [
      'Most students nhưng most of the students; không dùng most of students trong mẫu cơ bản.',
      'A number of students are… nhưng the number of students is…; kiểm tra chủ ngữ.',
      'Less/fewer có ngoại lệ với số đo; không áp dụng quy tắc đếm được một cách máy móc.',
    ],
    [
      t(
        'Chọn theo danh từ',
        ['N đếm được số nhiều', 'N không đếm được'],
        [
          ['many / several', 'much'],
          ['few / a few', 'little / a little'],
          ['too many', 'too much'],
          ['fewer', 'less'],
          ['some / any / a lot of / plenty of', 'some / any / a lot of / plenty of'],
        ],
      ),
      t(
        'Most, all và enough',
        ['Mẫu', 'Ví dụ / nghĩa'],
        [
          ['most + N / most of + cụm xác định', 'most books / most of my books'],
          ['all (of) + the/these/my + N', 'all (of) the books; với đại từ: all of them'],
          ['enough + N / Adj + enough', 'enough time; old enough'],
        ],
      ),
    ],
    [
      ['small-quantity', 0],
      ['number-less', 0],
    ],
    ['much many few little a few a little several enough'],
  ),
  q(
    'adjectives',
    'Tính từ mô tả người/vật; phân biệt tác động -ing và cảm nhận -ed.',
    { 'adjective-positions': [0, 1, 2], 'ed-ing-gradability': [0], 'adjective-patterns': [0, 1] },
    [
      'Be, seem, look, feel, smell, taste, sound, become, remain thường nhận Adj khi mô tả S.',
      'Tính từ đứng trước N hoặc sau linking verb; sau đại từ bất định: something useful.',
      'Tìm cái gây cảm giác (-ing) và đối tượng chịu cảm giác (-ed), không chỉ nhìn chủ ngữ người/vật.',
    ],
    [
      'Người cũng có thể boring (gây chán); không có quy tắc “người luôn -ed”.',
      'Look có thể là động từ hành động: look carefully at…; friendly/lovely/lonely thường là Adj.',
    ],
    [
      t(
        'ED và ING',
        ['Cảm nhận / trạng thái', 'Gây cảm giác', 'Ví dụ ngắn'],
        [
          ['interested', 'interesting', 'I am interested in this interesting topic.'],
          ['bored', 'boring', 'She is bored with the boring film.'],
          ['excited', 'exciting', 'We are excited about the exciting trip.'],
          ['tired', 'tiring', 'I am tired after a tiring day.'],
          ['surprised', 'surprising', 'He was surprised by the surprising news.'],
        ],
      ),
    ],
    [
      ['adjective-positions', 0],
      ['ed-ing-gradability', 0],
    ],
    ['linking verb interested interesting bored boring excited tired surprised'],
  ),
  q(
    'adverbs',
    'Xác định từ đang được bổ nghĩa trước khi chọn Adj hay Adv.',
    { 'adverb-types': [0, 1, 2], 'adverb-formation': [2], 'confusing-adverbs': [0, 1, 2, 3] },
    [
      'Động từ hành động có thể được bổ nghĩa bởi Adv: speak fluently; không đặt trạng từ cách thức chen giữa V và O trong mẫu cơ bản.',
      'Adv có thể đứng trước Adj/Adv: extremely useful, very quickly.',
      'Trạng từ tần suất thường trước V chính nhưng sau be: often reads / is often late.',
    ],
    [
      'Fast không thêm -ly; hardly không phải dạng Adv cùng nghĩa với hard.',
      'Good là Adj; well thường là Adv, nhưng có thể là Adj nghĩa khỏe: I feel well.',
    ],
    [
      t(
        'Các cặp phải nhớ nghĩa',
        ['Từ', 'Nghĩa / ví dụ'],
        [
          ['good / well', 'a good speaker / speak well'],
          ['hard / hardly', 'work hard = chăm chỉ / hardly work = hầu như không làm'],
          ['late / lately', 'arrive late = muộn / lately = gần đây'],
          ['near / nearly', 'stand near = đứng gần / nearly finished = gần xong'],
          ['fast / fast', 'a fast car / drive fast'],
          ['high / highly', 'fly high = cao / highly effective = hiệu quả cao'],
        ],
      ),
    ],
    [
      ['confusing-adverbs', 0],
      ['adverb-formation', 0],
    ],
    ['hardly well good hard lately nearly fast fluently'],
  ),
  q(
    'comparisons',
    'Nhận diện quan hệ bằng/hơn/nhất; tránh so sánh kép sai.',
    { equality: [0, 1], 'comparative-superlative': [0, 1, 2], 'degree-change': [0, 1, 2] },
    [
      'Than thường gợi ý so sánh hơn; as…as dùng dạng Adj/Adv cơ bản ở giữa.',
      'Adj ngắn thường -er/-est; Adj dài và nhiều Adv dùng more/most. Kiểm tra dạng bất quy tắc.',
      'Much, far, a lot, even, slightly bổ nghĩa cho so sánh hơn.',
    ],
    [
      'More better, more taller, the most easiest đều đánh dấu so sánh hai lần; very better không phải mẫu thông thường.',
      'Further có thể nghĩa thêm nữa; farther thường nhấn khoảng cách. Hai âm tiết có biến thể: kiểm tra từ cụ thể.',
    ],
    [
      t(
        'Bất quy tắc',
        ['Gốc', 'Hơn', 'Nhất'],
        [
          ['good / well', 'better', 'best'],
          ['bad / badly', 'worse', 'worst'],
          ['many / much', 'more', 'most'],
          ['little (lượng)', 'less', 'least'],
          ['far', 'farther / further', 'farthest / furthest'],
        ],
      ),
      t(
        'Tăng tiến và mức độ',
        ['Mẫu', 'Ví dụ'],
        [
          [
            'the + comparative…, the + comparative…',
            'The more you practise, the better you become.',
          ],
          ['-er and -er / more and more + Adj', 'colder and colder; more and more useful'],
          ['much/far/a lot/even/slightly + comparative', 'much better; slightly taller'],
        ],
      ),
    ],
    [
      ['equality', 0],
      ['degree-change', 0],
    ],
    ['more better more taller easiest very better'],
  ),
  q(
    'word-formation',
    'Chọn đúng họ từ rồi kiểm tra chính tả, nghĩa và chức năng.',
    { 'families-affixes': [0, 1, 2], 'confusable-words': [0, 1, 2, 3] },
    [
      'Xác định vị trí cần N/V/Adj/Adv trước khi nhìn hậu tố.',
      'N thường -tion/-sion/-ment/-ness/-ity/-er/-or; Adj thường -ful/-less/-ous/-ive/-able/-ible/-al/-ic.',
      'V có thể -ize/-ise/-ify/-en; Adv thường -ly. Luôn kiểm tra từ thực tế, không tự ghép hậu tố.',
    ],
    [
      'Hậu tố là gợi ý: teacher là danh từ chỉ người nhưng các từ tận cùng -er không phải luôn là N.',
      'Advice (N) khác advise (V); success (N) khác succeed (V). Careless và careful khác nghĩa.',
    ],
    [
      t(
        'Word families',
        ['N', 'V', 'Adj', 'Adv'],
        [
          ['decision', 'decide', 'decisive', 'decisively'],
          ['success', 'succeed', 'successful', 'successfully'],
          ['beauty', 'beautify', 'beautiful', 'beautifully'],
          ['care', 'care', 'careful / careless', 'carefully / carelessly'],
        ],
      ),
    ],
    [
      ['families-affixes', 0],
      ['confusable-words', 0],
    ],
    ['decide decision decisive decisively success succeed beauty care suffix prefix'],
  ),
];
