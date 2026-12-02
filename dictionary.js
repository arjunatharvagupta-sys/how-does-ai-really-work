const terms = [
  ['Foundations', 'AI', 'Artificial intelligence', 'A broad name for computer systems that perform tasks associated with perception, language, reasoning, prediction, or decision-making.'],
  ['Foundations', 'ML', 'Machine learning', 'A branch of AI where systems learn patterns from data instead of being explicitly programmed with every rule.'],
  ['Foundations', 'Deep learning', '', 'Machine learning built from neural networks with many layers; it drives most modern generative AI.'],
  ['Foundations', 'Generative AI', 'GenAI', 'AI that creates new content such as text, images, audio, video, or code from learned patterns.'],
  ['Foundations', 'Model', '', 'A trained mathematical system that transforms inputs into predictions or generated output.'],
  ['Foundations', 'Foundation model', '', 'A general-purpose model trained on broad data that can later be adapted to many tasks.'],
  ['Foundations', 'Neural network', 'NN', 'A network of layered mathematical operations whose learned parameters transform numerical input into output.'],
  ['Foundations', 'Parameter', 'Weight', 'A learned number inside a model. Billions of parameters collectively shape what the model tends to predict.'],
  ['Foundations', 'Architecture', '', 'The model’s structural design: its layers, connections, attention mechanism, and data flow.'],
  ['Foundations', 'Transformer', '', 'The neural-network architecture behind most current language models, built around attention over tokens in context.'],
  ['Foundations', 'Dense model', '', 'A model that uses all—or nearly all—of its parameters for each input.'],
  ['Foundations', 'MoE', 'Mixture of Experts', 'An architecture that routes each input through only a small subset of specialized model components, increasing capacity without using every parameter each time.'],
  ['Representations', 'Token', '', 'A chunk of text processed as one unit by a model. It can be a word, word piece, space, punctuation mark, or code fragment.'],
  ['Representations', 'Tokenizer', '', 'The system that converts text into tokens and token IDs before a language model processes it.'],
  ['Representations', 'Vocabulary', '', 'The fixed collection of token pieces a tokenizer knows how to map to IDs.'],
  ['Representations', 'Token ID', '', 'The integer assigned to a token before it is converted into a learned numerical representation.'],
  ['Representations', 'Embedding', '', 'A vector of learned numbers representing a token, image patch, document, or other item in a way a model can process.'],
  ['Representations', 'Vector', '', 'An ordered list of numbers. Vectors are the basic format models use for internal representations.'],
  ['Representations', 'Latent space', '', 'A learned numerical space where complex inputs are represented in compressed form; often used in image and audio generation.'],
  ['Representations', 'Similarity search', '', 'Finding vectors near one another in an embedding space, commonly used to retrieve relevant documents.'],
  ['Training', 'Dataset', '', 'A collection of examples used to train, tune, or evaluate a model.'],
  ['Training', 'Pretraining', '', 'Large-scale initial training on broad data, usually with a general objective such as predicting the next token.'],
  ['Training', 'Fine-tuning', '', 'Additional training that adapts a pretrained model to a specific task, domain, tone, or behavior.'],
  ['Training', 'SFT', 'Supervised fine-tuning', 'Fine-tuning on examples of desired input-output behavior, such as instructions paired with strong answers.'],
  ['Training', 'Instruction tuning', '', 'Fine-tuning that teaches a model to follow requests and format responses helpfully.'],
  ['Training', 'Loss', '', 'A number that measures how wrong a model’s prediction was according to its training objective.'],
  ['Training', 'Backpropagation', '', 'The method used to calculate how each parameter contributed to a model’s error.'],
  ['Training', 'Gradient descent', '', 'An optimization method that repeatedly adjusts parameters in the direction expected to reduce loss.'],
  ['Training', 'Optimizer', '', 'The algorithm that turns gradients into parameter updates; common examples include Adam and AdamW.'],
  ['Training', 'Learning rate', '', 'The size of each parameter update. Too large can destabilize training; too small can make learning slow.'],
  ['Training', 'Batch', '', 'A group of training examples processed together before the model updates its parameters.'],
  ['Training', 'Epoch', '', 'One complete pass through a training dataset. Large language models often train by token count rather than tidy epochs.'],
  ['Training', 'RLHF', 'Reinforcement learning from human feedback', 'A family of methods that uses human preference data to encourage outputs people judge to be more helpful, safe, or aligned.'],
  ['Training', 'DPO', 'Direct preference optimization', 'A method that trains a model directly from preferred and dispreferred answers without a separate reward-model optimization loop.'],
  ['Training', 'Distillation', '', 'Training a smaller model to imitate a larger model’s behavior, often to reduce cost or latency.'],
  ['Inference', 'Inference', '', 'Using a trained model to process an input and generate a prediction or response; parameters normally remain fixed.'],
  ['Inference', 'Context window', '', 'The maximum amount of tokenized information a model can consider at once.'],
  ['Inference', 'Prompt', '', 'The text, instructions, examples, and context supplied to a model for a specific response.'],
  ['Inference', 'System prompt', '', 'High-priority instructions that shape a model’s role, style, rules, or operating context.'],
  ['Inference', 'Logits', '', 'Raw model scores for possible next tokens before they are converted to probabilities.'],
  ['Inference', 'Softmax', '', 'A mathematical function that converts raw scores into probabilities that add up to one.'],
  ['Inference', 'Sampling', '', 'The rule for selecting a next token from a probability distribution instead of always taking the most likely one.'],
  ['Inference', 'Temperature', '', 'A sampling control: lower values make output more predictable; higher values allow more variation.'],
  ['Inference', 'Top-k', '', 'A sampling rule that keeps only the k most likely next-token candidates.'],
  ['Inference', 'Top-p', 'Nucleus sampling', 'A sampling rule that keeps the smallest group of candidates whose total probability reaches p.'],
  ['Inference', 'Autoregressive', '', 'Generating one token at a time, using every generated token as context for the next.'],
  ['Inference', 'KV cache', 'Key-value cache', 'Stored attention information from earlier tokens that avoids recomputing the entire context during generation.'],
  ['Retrieval & tools', 'RAG', 'Retrieval-augmented generation', 'A pattern where a system retrieves relevant documents and includes them in the model context before generating an answer.'],
  ['Retrieval & tools', 'Vector database', '', 'A storage system optimized for searching embeddings by similarity.'],
  ['Retrieval & tools', 'Tool calling', 'Function calling', 'Letting a model request a structured action, such as searching a database or calling an API, which surrounding software executes.'],
  ['Retrieval & tools', 'Grounding', '', 'Connecting a model response to external information, such as retrieved documents, tools, or known constraints.'],
  ['Retrieval & tools', 'Hallucination', '', 'A plausible-sounding output that is inaccurate, unsupported, or invented.'],
  ['Architecture', 'Attention', '', 'A mechanism that weighs information from different parts of the current input when producing a representation.'],
  ['Architecture', 'Self-attention', '', 'Attention in which tokens attend to other tokens in the same sequence.'],
  ['Architecture', 'Multi-head attention', '', 'Multiple attention calculations run in parallel so a model can capture different relationships at once.'],
  ['Architecture', 'Feed-forward network', 'FFN', 'A neural-network sublayer that transforms each token representation independently after attention has mixed contextual information.'],
  ['Architecture', 'Activation', '', 'An intermediate numerical value produced as information moves through a neural network.'],
  ['Architecture', 'Multimodal model', '', 'A model that can work with more than one data type, such as text, images, audio, or video.'],
  ['Hardware & performance', 'CPU', 'Central processing unit', 'A flexible processor with a smaller number of powerful cores, ideal for varied and sequential work.'],
  ['Hardware & performance', 'GPU', 'Graphics processing unit', 'A processor with many parallel cores, well suited to the large matrix operations common in neural networks.'],
  ['Hardware & performance', 'TPU', 'Tensor processing unit', 'A specialized accelerator designed for tensor operations used in machine learning.'],
  ['Hardware & performance', 'NPU', 'Neural processing unit', 'A specialized AI accelerator, often integrated into consumer devices for efficient local inference.'],
  ['Hardware & performance', 'VRAM', 'Video random-access memory', 'High-speed memory attached to a GPU; it holds model weights, context, and temporary values during computation.'],
  ['Hardware & performance', 'HBM', 'High-bandwidth memory', 'A memory technology that places memory close to a processor to supply data at very high rates.'],
  ['Hardware & performance', 'Memory bandwidth', '', 'How quickly a chip can move data between memory and compute units; it is a major AI performance bottleneck.'],
  ['Hardware & performance', 'FLOPS', 'Floating-point operations per second', 'A measure of numerical computing throughput. It indicates possible compute capacity, not guaranteed model speed.'],
  ['Hardware & performance', 'Latency', '', 'How long one request takes, often measured from sending a prompt to receiving the first token or final output.'],
  ['Hardware & performance', 'Throughput', '', 'How much work a system completes over time, such as tokens generated per second across many requests.'],
  ['Hardware & performance', 'Batching', '', 'Processing multiple requests together to use hardware more efficiently, sometimes at the cost of added latency.'],
  ['Hardware & performance', 'Quantization', '', 'Representing model numbers with fewer bits to reduce memory use and speed up inference, sometimes with some quality loss.'],
  ['Generation', 'Diffusion model', '', 'A generator that learns to turn noise into an image, audio clip, or other output through many denoising steps.'],
  ['Generation', 'Denoising', '', 'The repeated removal of predicted noise in a diffusion-generation process.'],
  ['Generation', 'Latent diffusion', '', 'Diffusion performed in a compressed latent representation instead of directly on full-resolution pixels.'],
  ['Generation', 'Guidance scale', '', 'A diffusion control that increases how strongly generation follows a prompt, sometimes reducing natural variety when set too high.'],
  ['Generation', 'Inpainting', '', 'Generating or repairing a selected region of an existing image while preserving the surrounding area.'],
  ['Generation', 'Outpainting', '', 'Extending an image beyond its original borders by generating new surrounding content.'],
  ['Generation', 'Text-to-video', '', 'Generating video conditioned on a text prompt; it must handle visual quality and consistency across time.'],
  ['Agents & evaluation', 'Agent', '', 'A system that combines a model with tools, instructions, state, and an observe–act–check loop.'],
  ['Agents & evaluation', 'Orchestration', '', 'The application logic that coordinates models, prompts, tools, retrieval, workflows, and user interactions.'],
  ['Agents & evaluation', 'Planning', '', 'Breaking a goal into candidate actions and deciding what to do next; it can be performed by a model or fixed workflow logic.'],
  ['Agents & evaluation', 'Guardrail', '', 'A technical or procedural constraint intended to reduce unsafe, unwanted, or out-of-scope behavior.'],
  ['Agents & evaluation', 'Eval', 'Evaluation', 'A repeatable test used to measure model or system quality on defined tasks, behaviors, or safety cases.'],
  ['Agents & evaluation', 'Benchmark', '', 'A standardized evaluation dataset or task suite used to compare systems.'],
  ['Safety & risk', 'Alignment', '', 'The effort to make AI systems behave in ways consistent with intended goals, human preferences, and safety constraints.'],
  ['Safety & risk', 'Red teaming', '', 'Actively probing a system for failures, vulnerabilities, misuse paths, or unsafe outputs.'],
  ['Safety & risk', 'Jailbreak', '', 'A prompt or technique intended to bypass a model’s safety or behavior constraints.'],
  ['Safety & risk', 'Prompt injection', '', 'Untrusted text that tries to override a model’s instructions or manipulate tool-using behavior.'],
  ['Safety & risk', 'Data poisoning', '', 'Deliberately introducing malicious or misleading training data to alter model behavior.'],
  ['Safety & risk', 'Bias', '', 'A systematic distortion or unfair pattern in data, modeling, evaluation, or system outcomes.'],
  ['Safety & risk', 'Privacy', '', 'The protection of personal, sensitive, or confidential information in data, prompts, outputs, and system operation.']
];

const groups = ['All', ...new Set(terms.map(([group]) => group))];
let activeGroup = 'All';
const search = document.getElementById('term-search');
const list = document.getElementById('dictionary-list');
const count = document.getElementById('term-count');
const filter = document.getElementById('category-filter');

groups.forEach((group) => {
  const button = document.createElement('button');
  button.type = 'button'; button.textContent = group; button.dataset.group = group;
  button.addEventListener('click', () => { activeGroup = group; render(); });
  filter.append(button);
});

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = terms.filter(([group, term, abbreviation, definition]) => {
    const haystack = `${group} ${term} ${abbreviation} ${definition}`.toLowerCase();
    return (activeGroup === 'All' || group === activeGroup) && haystack.includes(query);
  });
  list.innerHTML = '';
  count.textContent = visible.length;
  [...filter.children].forEach((button) => button.classList.toggle('active', button.dataset.group === activeGroup));
  const grouped = visible.reduce((result, entry) => { (result[entry[0]] ||= []).push(entry); return result; }, {});
  Object.entries(grouped).forEach(([group, entries]) => {
    const section = document.createElement('section'); section.className = 'term-group';
    section.innerHTML = `<p class="section-kicker">/ ${group.toUpperCase()}</p>`;
    const entriesMarkup = entries.map(([, term, abbreviation, definition]) => `<article class="term-entry"><h2>${term}${abbreviation ? `<span>${abbreviation}</span>` : ''}</h2><p>${definition}</p></article>`).join('');
    section.insertAdjacentHTML('beforeend', entriesMarkup); list.append(section);
  });
  if (!visible.length) list.innerHTML = '<p class="no-results">NO MATCHES. Try a broader term or switch categories.</p>';
}

search.addEventListener('input', render);
document.querySelector('.theme-toggle').addEventListener('click', (event) => {
  document.body.classList.toggle('light');
  event.currentTarget.textContent = document.body.classList.contains('light') ? '[ DARK ]' : '[ THEME ]';
});
render();
