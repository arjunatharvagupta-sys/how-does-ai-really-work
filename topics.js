const topics = {
  overview: { number: '00', title: 'The model is a prediction engine.', file: 'overview.md', time: '06', summary: 'A model turns input into a probability distribution, then turns selected probabilities into a response—one token at a time.', flow: ['DATA', 'TOKENS', 'MODEL', 'PROBABILITIES', 'OUTPUT'], related: ['tokens', 'parameters', 'inference'], sections: [
    ['The whole system', 'Separate the model from the product around it. The model contains learned numerical parameters. The product may add a chat interface, memory, document search, tools, guardrails, and live information. These pieces can feel like one intelligence, but they do different jobs.'],
    ['From prompt to response', 'Your words become tokens and then numbers. The network transforms those numbers through many layers and scores possible next tokens. A sampling rule chooses one, appends it to the context, and starts again. The answer appears as a sentence only because this loop runs very quickly.'],
    ['Training versus inference', 'Training changes a model’s parameters over long runs using many examples. Inference uses frozen parameters to respond to a specific prompt. A chat session can be useful without changing the underlying model at all.'],
    ['What this does not mean', 'Predicting language is not the same as independently checking facts, keeping a durable memory, or having human-like goals. Those capabilities may be built around a model, but they are not guaranteed by next-token prediction alone.'] ] },
  tokens: { number: '01', title: 'Tokens are the units the model reads.', file: 'tokens.md', time: '08', summary: 'Text is converted into compact, numbered pieces before a language model can process it.', flow: ['TEXT', 'TOKENIZER', 'TOKEN IDS', 'EMBEDDINGS', 'MODEL'], related: ['overview', 'inference', 'parameters'], sections: [
    ['Not quite words', 'A token can be a word, part of a word, whitespace, punctuation, or a fragment of code. Tokenizers favor reusable pieces, which keeps their vocabulary manageable while covering many languages and unusual strings. That is why one word can split in an unexpected way.'],
    ['Token IDs and embeddings', 'Each token receives an integer ID. The ID itself has no meaning until the model maps it to an embedding: a long list of learned numbers. In that numerical space, similar usage patterns can end up near one another. The model works on vectors, not visible letters.'],
    ['Context is a budget', 'A context window is the finite number of tokens the model can consider in one pass. Instructions, chat history, attached documents, tool results, and the latest prompt all compete for that budget. Longer context can help, but it costs more compute and does not create perfect recall.'],
    ['Why tokenization matters', 'Token count affects latency and price because each token requires model computation. It also affects how efficiently a model handles different languages, formatting, and source code. “One word” is not a reliable unit for estimating model work.'] ] },
  parameters: { number: '02', title: 'Parameters are learned numerical settings.', file: 'parameters.md', time: '09', summary: 'A neural network learns by adjusting a massive collection of weights that shape how it transforms input into output.', flow: ['TOKEN', 'VECTOR', 'LAYER 01', 'LAYER N', 'LOGITS'], related: ['training', 'tokens', 'hardware'], sections: [
    ['Weights, biases, and layers', 'A parameter is typically a number used in a mathematical operation. Weights determine how strongly signals influence one another; biases shift those calculations. A transformer model applies many layers of these operations, gradually transforming the representations of the tokens in context.'],
    ['Embeddings and representations', 'An embedding is a learned vector representation. Early layers may capture local patterns; later layers can represent more abstract relationships. The model does not keep a labeled dictionary of concepts. Instead, useful structure is distributed across many parameter values and activations.'],
    ['Attention', 'Attention lets a token’s representation draw information from other tokens in the current context. It is one reason a model can connect a pronoun to a noun much earlier in a paragraph, or use a constraint stated near the beginning of a prompt. Attention is selective weighting, not a spotlight of consciousness.'],
    ['Size is not everything', 'More parameters can increase capacity, but architecture, data quality, training compute, alignment, and evaluation matter too. Models can also route a prompt through only part of their total parameter set, as in mixture-of-experts architectures.'] ] },
  training: { number: '03', title: 'Training adjusts the model by measuring error.', file: 'training.md', time: '10', summary: 'Across enormous amounts of data, a model predicts what comes next, measures its miss, and makes a tiny numerical correction.', flow: ['DATA', 'PREDICT', 'LOSS', 'GRADIENT', 'UPDATE'], related: ['parameters', 'tokens', 'limits'], sections: [
    ['Prepare the data', 'Before training, data is collected, licensed or curated, filtered, deduplicated, and tokenized. These decisions determine what examples the model sees and how often it sees them. Training data is not neutral raw material: selection and exclusion choices matter.'],
    ['The loss signal', 'For a given sequence, the model assigns probabilities to possible next tokens. The correct next token receives a score based on how surprised the model was. This error measure is called loss. A lower loss generally means the model is better at matching patterns in its training objective.'],
    ['Backpropagation and gradient descent', 'Backpropagation calculates how each parameter contributed to the error. An optimizer then makes a small update in the direction expected to reduce future error. Individual updates are tiny; learning comes from repeating this process over many examples and many steps.'],
    ['After pretraining', 'Pretraining produces broad pattern-recognition ability. Fine-tuning can teach narrower behavior using examples. Preference and safety training can reward outputs people judge to be more helpful or safer. None of these stages makes a model infallible.'] ] },
  inference: { number: '04', title: 'Inference is the model running in real time.', file: 'inference.md', time: '08', summary: 'At inference time, trained weights stay fixed while the model repeatedly selects the next token for the current context.', flow: ['PROMPT', 'TOKENS', 'FORWARD PASS', 'SAMPLE', 'REPEAT'], related: ['tokens', 'hardware', 'overview'], sections: [
    ['A forward pass', 'The model processes the current token sequence through its layers and produces logits: raw scores for every possible next token. A softmax conversion turns those scores into probabilities. The selected next token becomes part of the input for the following step.'],
    ['Sampling changes the voice', 'At low temperature, the probability distribution becomes sharper and the model tends to choose the most likely continuation. At higher temperature, lower-probability choices become more likely. Top-k and top-p rules can further restrict which candidates are considered.'],
    ['Speed has two parts', 'Time to first token reflects prompt processing and scheduling. Tokens per second reflects the speed of the repeated generation loop. Long prompts, large models, tool calls, and limited hardware can all affect the wait.'],
    ['Why answers vary', 'When sampling is involved, the same prompt can produce different valid continuations. Even at low randomness, changes to system instructions, context, retrieval results, or model version can significantly change the answer.'] ] },
  hardware: { number: '05', title: 'GPUs fit the math AI needs to do.', file: 'hardware.md', time: '09', summary: 'Modern neural networks spend much of their time on large parallel matrix operations and moving data through memory.', flow: ['MODEL WEIGHTS', 'MEMORY', 'MATRIX MATH', 'CHIP CORES', 'TOKENS'], related: ['parameters', 'inference', 'cli-terminal'], sections: [
    ['CPU versus GPU', 'CPUs prioritize a small number of flexible, powerful cores and are excellent at varied, sequential tasks. GPUs contain many simpler cores designed to perform similar operations in parallel. Neural-network workloads contain huge batches of similar multiplications, which makes this parallelism valuable.'],
    ['Matrix multiplication', 'A model’s layers repeatedly multiply large arrays of numbers. GPU hardware and software libraries are heavily optimized for this exact operation. Specialized accelerators, including TPUs and NPUs, go further by focusing on the numerical formats and data movement common in machine learning.'],
    ['The memory wall', 'A large model’s weights must be read from memory. If the chip cannot access them quickly enough, compute cores wait. This makes VRAM capacity and memory bandwidth central concerns, especially for large models and long contexts.'],
    ['Training and inference differ', 'Training stores extra intermediate values and needs distributed communication between many chips. Inference often focuses more on response latency, throughput, and cost. Quantization, batching, and caching can make inference much more efficient.'] ] },
  limits: { number: '06', title: 'Plausible is not the same as true.', file: 'limits.md', time: '08', summary: 'Language models generate likely continuations. That makes them useful, but it also creates specific and important failure modes.', flow: ['PROMPT', 'PATTERN', 'PLAUSIBLE TEXT', 'VERIFY', 'DECISION'], related: ['training', 'inference', 'agents'], sections: [
    ['Hallucinations', 'A hallucination is an output that sounds credible but is inaccurate, unsupported, or invented. The underlying mechanism is not a broken fact database; it is a system trained to continue patterns in language. Fluent prose and citations that look realistic are not proof.'],
    ['Blind spots and bias', 'A model reflects patterns in its training data and in its training objective. Underrepresented viewpoints, outdated information, duplicated errors, and social bias can influence its outputs. Evaluation can reveal some issues, but it cannot exhaustively test every prompt and context.'],
    ['Tools improve, not replace, verification', 'Retrieval can supply documents, browsing can fetch fresh sources, and calculators can handle arithmetic. The model still needs to select tools, interpret results, and communicate an answer. Good system design includes provenance, checks, and human judgment for high-stakes work.'],
    ['Use it with the right posture', 'Treat AI as a fast, flexible collaborator for drafts, analysis, explanation, and transformation—not as an unquestionable authority. The higher the consequence of an error, the more independent verification you should require.'] ] },
  vision: { number: '07', title: 'Vision models turn pixels into representations.', file: 'vision.md', time: '08', summary: 'Computer vision systems learn patterns in images by converting pixels or image patches into numerical representations.', flow: ['PIXELS', 'PATCHES', 'FEATURES', 'REPRESENTATION', 'TASK'], related: ['image-video', 'parameters', 'tokens'], sections: [
    ['From pixels to patches', 'Images arrive as grids of color values. A vision transformer commonly divides the image into patches, maps each patch into a vector, and processes those vectors with transformer layers. Older convolutional networks use local filters that move across the image to find patterns.'],
    ['Learning visual structure', 'During training, models see examples paired with labels, captions, or other signals. They learn features useful for recognizing objects, estimating depth, matching images to text, or detecting patterns. A learned representation can support many downstream tasks.'],
    ['Multimodal models', 'A multimodal model connects image representations with text representations. This can enable image descriptions, visual question answering, and instructions that refer to an uploaded picture. It does not guarantee perfect perception; small details, text, and unusual images can still cause errors.'],
    ['A useful caution', 'An image model can learn correlations without understanding a scene the way a person does. Background cues, camera angle, image quality, and dataset bias can all influence what it predicts.'] ] },
  agents: { number: '08', title: 'An agent wraps a model in a loop.', file: 'agents.md', time: '09', summary: 'An agent combines a model with tools, instructions, state, and a repeated observe–act–check cycle.', flow: ['OBSERVE', 'PLAN', 'TOOL', 'RESULT', 'REPEAT'], related: ['cli-terminal', 'limits', 'inference'], sections: [
    ['Model versus agent', 'A language model produces a response to its current context. An agent is a wider system that can decide on a next action, invoke a search API or terminal, read the result, and continue. The model may supply planning and interpretation, but the tools and loop are separate engineering choices.'],
    ['The action loop', 'A typical agent observes its current task and state, proposes an action, executes it through a constrained tool, inspects the result, then decides whether to continue. Clear tool interfaces and well-scoped permissions are essential because the agent can have effects beyond generating text.'],
    ['Memory and retrieval', 'Agents may keep short-term state in the current context and retrieve durable notes, documents, or task records when needed. Retrieval is not the same as the model remembering: the system chooses what to bring back into the prompt.'],
    ['Failure modes multiply', 'An agent can misunderstand a goal, select a bad tool, act on stale information, or stop too early. Reliable agents need constraints, retries, logging, verification steps, and human approval for consequential actions.'] ] },
  'image-video': { number: '09', title: 'Generative images start from noise.', file: 'image-video.md', time: '10', summary: 'Many image generators learn to remove noise step by step, guided by a text or image condition.', flow: ['NOISE', 'CONDITION', 'DENOISE', 'LATENT IMAGE', 'OUTPUT'], related: ['vision', 'parameters', 'hardware'], sections: [
    ['The diffusion idea', 'Diffusion models are trained to reverse a noising process. At generation time, they begin with random noise and repeatedly predict how to make it less noisy. A prompt acts as a condition that guides this long chain toward image features associated with the requested text.'],
    ['Latent space', 'Working directly at full image resolution is expensive. Many systems compress images into a smaller latent representation, perform denoising there, then decode the result back into pixels. The latent is numerical and compact; it is not a hidden folder of complete images.'],
    ['Why video is harder', 'Video needs individual frames to look good and consecutive frames to remain consistent. Models must account for motion, camera changes, identity, physics, and temporal continuity. That adds large compute and memory demands compared with generating a single image.'],
    ['Control and limits', 'Prompts, reference images, masks, and motion controls can influence a result, but they do not provide exact deterministic control. Fine text, hands, long sequences, and complex interactions remain challenging because the system generates a plausible visual continuation.'] ] },
  'cli-terminal': { number: '10', title: 'The terminal is a system interface.', file: 'cli-terminal.md', time: '07', summary: 'A command-line interface gives people and AI tools a precise way to work with files, programs, processes, and repeatable workflows.', flow: ['COMMAND', 'PROCESS', 'STDIN', 'STDOUT', 'FILES'], related: ['agents', 'hardware', 'inference'], sections: [
    ['Commands and processes', 'A shell accepts a command, starts a process, and returns output or an error. Commands can inspect files, transform data, run programs, and connect separate tools. The interface is terse, but its precise inputs and outputs make it excellent for automation.'],
    ['Pipes and streams', 'Programs often read input from standard input and write results to standard output. A pipe sends one program’s output into another program’s input, allowing small tools to be composed into a workflow. Logs and error streams make it easier to inspect what happened.'],
    ['Why it matters for AI', 'Terminals can run local models, prepare datasets, launch experiments, inspect system resources, and call APIs. They also provide a constrained tool surface for agents: instead of vague computer control, an agent can run a specific command and inspect structured output.'],
    ['Safety and reproducibility', 'Commands can have real effects. Good practice includes using explicit paths, reviewing destructive actions, logging runs, pinning dependencies, and keeping environment variables out of source code. A repeatable command is often easier to audit than a series of manual clicks.'] ] }
};

const key = new URLSearchParams(window.location.search).get('topic');
const safeKey = key in topics ? key : 'overview';
const topic = topics[safeKey];
const order = Object.keys(topics);
const index = order.indexOf(safeKey);
const byId = (id) => document.getElementById(id);

byId('doc-file').textContent = topic.file;
byId('doc-time').textContent = `${topic.time} MIN`;
byId('doc-kicker').textContent = `[ ${topic.number} / EXTENDED FIELD GUIDE ]`;
byId('doc-title').textContent = topic.title;
byId('doc-summary').textContent = topic.summary;
document.title = `AI // ${topic.file.toUpperCase()}`;

topic.flow.forEach((item, position) => {
  const part = document.createElement('span'); part.textContent = item; byId('doc-line').append(part);
  if (position < topic.flow.length - 1) { const arrow = document.createElement('b'); arrow.textContent = '→'; byId('doc-line').append(arrow); }
});
topic.sections.forEach(([heading, copy], position) => {
  const anchor = `${safeKey}-${position + 1}`;
  const item = document.createElement('li');
  item.innerHTML = `<a href="#${anchor}"><span>${String(position + 1).padStart(2, '0')}</span>${heading}</a>`;
  byId('contents-list').append(item);
  const section = document.createElement('section'); section.className = 'doc-section'; section.id = anchor;
  section.innerHTML = `<p class="section-kicker">${String(position + 1).padStart(2, '0')} / ${heading.toUpperCase()}</p><h2>${heading}</h2><p>${copy}</p>`;
  byId('doc-body').append(section);
});

const misconception = document.createElement('aside');
misconception.className = 'misconception';
misconception.innerHTML = `<p>COMMON MISCONCEPTION</p><strong>${topic.title.replace('.', '')} is not a single isolated trick. It depends on data, numerical representations, computation, and choices made by people building the wider system.</strong>`;
byId('doc-body').append(misconception);
topic.related.forEach((relatedKey) => {
  const relatedTopic = topics[relatedKey]; const link = document.createElement('a');
  link.href = `topic.html?topic=${relatedKey}`;
  link.innerHTML = `<span>${relatedTopic.number}</span> ${relatedTopic.file} <b>↗</b>`;
  byId('related-list').append(link);
});

const previousKey = order[(index - 1 + order.length) % order.length];
const nextKey = order[(index + 1) % order.length];
byId('previous-link').href = `topic.html?topic=${previousKey}`;
byId('previous-link').textContent = `← ${topics[previousKey].file}`;
byId('next-link').href = `topic.html?topic=${nextKey}`;
byId('next-link').textContent = `${topics[nextKey].file} →`;

const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '[ DARK ]' : '[ THEME ]';
});
