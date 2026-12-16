export const examSteps = [
  'Xác định từ loại cần điền từ chức năng của chỗ trống.',
  'Đọc cấu trúc trước và sau chỗ trống, gồm cả tân ngữ và giới từ.',
  'Tìm chủ ngữ, động từ và mốc thời gian của từng mệnh đề.',
  'Kiểm tra dạng V1, V-ing, to V, V2 hoặc V3 theo cấu trúc.',
  'Loại phương án sai ngữ pháp trong ngữ cảnh đã xác định.',
  'Đọc lại toàn câu để kiểm tra nghĩa và sự tự nhiên.',
];
export const recognitionRows = [
  ['do/does/did (trợ động từ)', 'V1', 'Did she go? Khác do là động từ chính: She does homework.'],
  ['modal', 'V1', 'can go; modal hoàn thành có have + V3: must have left.'],
  [
    'have/has/had (trợ động từ hoàn thành)',
    'V3',
    'has finished; have là động từ chính có mẫu khác: have to go.',
  ],
  ['enjoy/avoid/finish', 'V-ing', 'enjoy reading trong mẫu bổ ngữ đang xét.'],
  ['decide/want/hope', 'to V', 'decide to leave; want còn có thể nhận O: want someone to help.'],
  ['many', 'N đếm được số nhiều', 'many books; kiểm tra danh từ trung tâm.'],
  ['much', 'N không đếm được', 'much information; xác định nghĩa của N trong câu.'],
  ['each/every', 'thường + N số ít', 'every student; every còn có mẫu every two days.'],
  ['whose', 'thường + N', 'whose book; whose cũng có thể đứng độc lập trong câu hỏi.'],
  [
    'linking verb mô tả S',
    'thường + Adj',
    'feels happy; không nhầm look là hành động trong look carefully.',
  ],
  [
    'although',
    'mệnh đề trong mẫu cơ bản',
    'although it rained; có thể rút gọn khi điều kiện phù hợp.',
  ],
  [
    'despite',
    'NP/V-ing trong mẫu cơ bản',
    'despite the rain; despite the fact that + mệnh đề cũng đúng.',
  ],
  [
    'since (điểm bắt đầu)',
    'mốc thời gian',
    'since 2020; since cũng có thể là liên từ chỉ nguyên nhân.',
  ],
  ['for (thời lượng)', 'khoảng thời gian', 'for two hours; không tự quyết định duy nhất một thì.'],
];
export const priorityTraps = [
  ['Advices', 'Advice', 'Ở nghĩa lời khuyên thông thường, advice không đếm được.'],
  ['An university', 'A university', 'Chọn theo âm /j/, không theo chữ u.'],
  ['Did she went?', 'Did she go?', 'Did đã chia quá khứ; động từ chính dùng V1.'],
  ['She enjoys to read.', 'She enjoys reading.', 'Enjoy nhận V-ing trong mẫu này.'],
  ['He decided going.', 'He decided to go.', 'Decide nhận to V trong mẫu này.'],
  ['She speaks English fluent.', 'She speaks English fluently.', 'Cần trạng từ bổ nghĩa cách nói.'],
  ['Everyone have a ticket.', 'Everyone has a ticket.', 'Everyone dùng V số ít trong mẫu cơ bản.'],
  ['More better', 'Better', 'Better đã là so sánh hơn.'],
  [
    'Despite it rained, we went out.',
    'Although it rained, we went out.',
    'Giữ mệnh đề S + V nên chọn although; hoặc despite the rain.',
  ],
  ['Since two years (nói độ dài)', 'For two years', 'For + thời lượng; since + mốc bắt đầu.'],
  ['I look forward to see you.', 'I look forward to seeing you.', 'To là giới từ trong cụm này.'],
  ['Enough tall', 'Tall enough', 'Enough đứng sau Adj nhưng trước N.'],
];
