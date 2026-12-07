---
title: Research
---

Currently I have two primary research agendas: meta-control and meta-cognition, and hierarchical reinforcement learning and analogies.

**Meta-control**

In my meta-control research, I'm interested in how within an individual, organism or AI, higher-level "meta"-agents can "perceive" lower-level agents and regulate their operation.

One example is how humans can use cognitive control and personal rules to resist temptations and pursue long-term goals (this is sometimes referred to as the self-control problem). In our preprint, my co-authors and I propose a reinforcement learning model where a lower-level base-agent exerts cognitive control to overcome temptations, and a higher-level meta-agent uses personal rules to optimally navigate the trade-off between achieving its long-term goals and occasionally indulging in highly rewarding exceptional temptations. See [Project self-control model]({{ '/projects/project-2.html' | relative_url }}) for more detail.

Another example of meta-control is regulation of planning - agents need to know when to stop planning (when a plan is good enough given the amount of time remaining to plan) as well as what to consider when planning. I'm currently building a computational model of a meta-controller for planning. See [Project meta-control for planning model]({{ '/projects/project-4.html' | relative_url }}).


Since aspects of meta-control span many literatures: psychology, cognitive neuroscience, artificial intelligence, behavioral economics, and philosophy, [I proposed a framework to provide a shared ontology for these different paradigms]({{ '/projects/project-1.html' | relative_url }}), clarifying how they can be seen as meta-control, and elucidating the representations and computations involved.


In future work, I hope to apply these architectures and insights to building more intelligent AI systems that can understand and modify their own internal processes. For example, the meta-control for planning model may provide insights to improve LLM meta-reasoning strategies.

**Hierarchical reinforcement learning**

One meta-control function the brain performs is to select good representations for solving a task, and search for a better representation if one "gets stuck on the task". This is the link from my meta-control research to my hierarchical reinforcement learning (HRL) research. I'm interested in how agents can amortize "fragments" or modules" of past task representations and solutions (MDP modules consisting of states, transitions and policies) and retrieve (by analogy) these modules for solving novel tasks. Re-use and generalization inevitably requires these representations and solutions to be hierarchical, since two situations or tasks only look "the same" under compression. These hierarchies capture the world at different levels of spatial-temporal, and conceptual abstraction. They must be learned ("macro" state or object and "macro" action discovery), abstracted (library learning), composed for action (planning) and communicated socially. See [Project HRL analogies framework]({{ '/projects/project-3.html' | relative_url }}) for an overview of the framework that David Nagy, I and colleagues proposed for describing how agents do this.

**Satellite research interests**

I published two Cogsci conference papers with [Surabhi Nath](https://bsky.app/profile/surabhisnath.bsky.social) and colleagues from Peter Dayan's lab on complexity. In the first paper, [Simplicity in Complexity](https://arxiv.org/abs/2403.03134), we built a novel model of complexity judgments for images using the Segment Anything Model, finding surprisingly high correlation between the number of segments and complexity. Segment Anything Model (SAM) serves as the "low-level perception", and complexity can be computed "on-top" of the outputs of this low-level perceptual system.

The link between complexity and meta-control is that complexity can be seen as a meta-cognitive measure of task representation relative to cognitive limits of the agent. Such meta-cognitive states can inform regulation strategies such as switching task representations when it is infeasible to solve the task with the current (overly complex) representation. Or giving up and asking for help from teachers.

I previously worked on risk-sensitivity and exploration. In our eLife paper [Individual differences in tail risk sensitive exploration using Bayes-adaptive Markov decision processes](https://elifesciences.org/articles/100366) my PI Peter Dayan and I present a Bayes-adaptive Markov decision process (BAMDP) model of risk-sensitive exploration. We capture different behavioral modes of mice exploring a novel object from [Akiti et al. 2022](https://pubmed.ncbi.nlm.nih.gov/36130595/), including the substantial individual differences from "brave" animals to "timid" animals with limited approach, and provide a generative, normative explanation of rational intermittent approach strategies. These cautious exporation behaviors occur widely in animal behavior. From animals in the forest approaching food sources, the squirrel at a park approaching a pedestrian for food, or someone with social anxiety cautiously exploring a new hobby.