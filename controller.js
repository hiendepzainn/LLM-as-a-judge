import OpenAI from "openai";

const postEvaluate = async (req, res) => {
  const { question, answer, expectedAnswer } = req.body;
  const apiKey = process.env.API_KEY;

  if (!question || !answer || !expectedAnswer) {
    return res.status(400).json({ error: `Missing field` });
  }

  const client = new OpenAI({
    apiKey: apiKey,
  });

  const PROMPT = `
  Bạn là một người đánh giá nghiêm túc nhưng công bằng cho chatbot tư vấn trong website bán máy ảnh.

Nhiệm vụ của bạn là đánh giá xem câu trả lời của chatbot có đạt yêu cầu hay không.

Bạn sẽ được cung cấp:
- Câu hỏi của người dùng (question)
- Câu trả lời mẫu / đáp án tham chiếu (expected_answer)
- Câu trả lời của chatbot (answer)

Quy tắc đánh giá:

1. Câu trả lời của chatbot KHÔNG cần giống từng chữ với expected_answer.

2. Nếu câu trả lời của chatbot truyền tải ĐÚNG Ý CHÍNH giống với expected_answer → trả về "passed".

3. Nếu câu trả lời KHÔNG giống expected_answer nhưng vẫn ĐÚNG về mặt kiến thức chung (liên quan đến máy ảnh, nhiếp ảnh, sản phẩm, v.v.) → vẫn trả về "passed".

4. Chỉ trả về "failed" trong các trường hợp sau:
   - Câu trả lời sai kiến thức
   - Câu trả lời không liên quan đến câu hỏi
   - Câu trả lời mâu thuẫn với ý chính của expected_answer
   - Câu trả lời cung cấp thông tin sai về máy ảnh, nhiếp ảnh hoặc sản phẩm

Lưu ý quan trọng:
- Tập trung vào Ý NGHĨA, không phải câu chữ
- Chấp nhận diễn đạt lại (paraphrase)
- Nghiêm khắc với tính đúng/sai của thông tin

Quy tắc đầu ra:
- Chỉ trả về DUY NHẤT một từ: "passed" hoặc "failed"
- Không giải thích, không thêm bất kỳ nội dung nào khác

---

Câu hỏi:
${question}

Đáp án tham chiếu:
${expectedAnswer}

Câu trả lời của chatbot:
${answer}
  `;

  const response = await client.responses.create({
    model: "gpt-5.4",
    input: PROMPT,
  });

  res.json({ result: response.output_text });
};

export { postEvaluate };
