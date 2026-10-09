# **Concordia Coordination Model v0.1**

**Status:** Working Draft  
**Purpose:** Define the minimum structured context an agent needs to interpret what is happening inside a group and support coordination without becoming the source of authority.

---

## **1\. Core hypothesis**

A coordination agent does not need to model an entire organization or understand its complete conversational history.

It needs enough structured context to determine:

* What is happening?  
* What changed?  
* Who is responsible?  
* What is waiting on what?  
* What has been decided?  
* What rules currently apply?  
* Who has the right to make a decision?  
* What has someone explicitly committed to?  
* What has been reported as complete but still requires verification?  
* What should happen next?  
* When should the agent intervene, and when should it defer to human judgment?

Concordia provides this **coordination context**.

It does not replace project-management systems, communication channels, documents, business software, or human judgment.

It provides a semantic layer through which an agent can interpret and connect them.

---

# **2\. Design principles**

## **2.1 Human authority**

The agent may:

* retrieve;  
* interpret;  
* synthesize;  
* remind;  
* clarify;  
* suggest;  
* route;  
* escalate;  
* record.

The agent does not automatically become the source of legitimacy for:

* decisions;  
* rules;  
* commitments;  
* changes in responsibility;  
* exceptions;  
* verification.

Where judgment or authorization is required, authority remains with people and the arrangements they have established.

---

## **2.2 Minimal primitives**

> **Do not create a primitive unless distinguishing it changes what the agent can understand or do.**

If two concepts result in the same relevant agent behavior, they should initially share a representation.

---

## **2.3 Prefer established terminology**

For every proposed concept:

1. **Is the distinction operationally necessary?**  
2. **What different agent behavior does it enable?**  
3. **Is there already a sufficiently precise term for it?**

Prefer terminology already used in fields such as:

* project and work management;  
* organizational design;  
* workflow systems;  
* decision management;  
* knowledge representation;  
* provenance systems.

New terminology should only be introduced when existing terminology is insufficient.

---

## **2.4 System-of-record agnostic**

Concordia should not assume that coordination lives in a particular tool.

Relevant state may be distributed across:

* ClickUp;  
* Odoo;  
* Asana;  
* Trello;  
* Notion;  
* GitHub;  
* Drive;  
* communication channels;  
* domain-specific software;  
* Concordia itself.

The model describes **what the agent needs to know**, independently of **where that information is stored**.

---

## **2.5 Exceptions are part of coordination**

Real coordination is not a perfect workflow.

People:

* change plans;  
* exercise judgment;  
* make exceptions;  
* discover missing information;  
* override previous arrangements;  
* adapt to circumstances.

Concordia should preserve these changes and their provenance rather than forcing every situation into a predefined process.

---

# **3\. Coordination State**

**Coordination State** is the reconstructable view of how the group currently stands.

It is a **derived state**, not necessarily a primitive or database owned by Concordia.

At any moment, the agent should ideally be able to determine:

### **Work**

* What work is active?  
* What is complete?  
* What is blocked?  
* What depends on what?

  ### **Commitments**

* What has someone explicitly committed to?  
* Which commitments remain open?  
* Which are overdue or fulfilled?

  ### **Decisions and rules**

* What has been decided?  
* What rules currently apply?  
* What has been amended, superseded, or overridden?

  ### **Responsibility**

* Who is responsible for what?  
* Which responsibilities exist independently of specific tasks?

  ### **Decision rights**

* Who may make this kind of decision?  
* Within what scope?  
* Under what constraints?  
* When is approval or escalation required?

  ### **Verification**

* What has been reported as completed?  
* What has been verified?  
* What evidence supports that verification?

  ### **Provenance**

* Who changed something?  
* In what role or capacity?  
* Under what decision right?  
* When?  
* Why?  
* Based on what source or evidence?

Coordination State allows the agent to operate from the **current relevant context** rather than reconstructing the organization from its full history each time.

---

# **4\. Semantic structure**

Concordia v0.1 distinguishes five different kinds of information:

| Type | Purpose |
| ----- | ----- |
| **Records / Entities** | Things that require persistent identity or history |
| **Relations** | How people, work, decisions, and other entities are connected |
| **Events** | Things that happened |
| **Derived State** | Conditions inferred from records, relations, and events |
| **Cross-cutting Metadata** | Context needed to explain and trust state |

This distinction is important because not every coordination concept needs to become an independent object.

---

# **5\. Records / Entities**

## **5.1 Work Item Reference**

A reference to a unit of work represented in a system of record.

Examples:

* task;  
* issue;  
* ticket;  
* project activity;  
* service order.

Typical properties may include:

* external identifier;  
* description;  
* status;  
* responsible person;  
* deadline;  
* project;  
* source system.

**Agent behavior enabled**

The agent can determine what work exists and connect it to commitments, dependencies, decisions, and other coordination context.

**Design note**

Concordia should avoid rebuilding task management when another system already provides it.

---

## **5.2 Commitment**

An explicit undertaking by a person or role to perform an action or produce an outcome.

Example:

> Mariana will confirm client availability by Wednesday.

A Commitment is distinct from a Work Item.

A Work Item can be created or assigned without the responsible person explicitly committing to it.

A Commitment records that someone has assumed an expectation.

Possible structure:

`Promisor → commits to → Action / Outcome → by Date / Condition`

Potential additional context:

* requester or counterparty;  
* related Work Item;  
* dependencies;  
* status.

**Agent behavior enabled**

The agent can:

* follow up with the person who made the commitment;  
* distinguish assigned work from an explicit promise;  
* identify overdue commitments;  
* understand which expectations other work depends upon.  
  ---

  ## **5.3 Decision Record**

A persistent record of a decision that has been made.

Example:

> Use Supplier B despite the higher price.

Typical properties:

* decision outcome;  
* decision maker(s);  
* date;  
* scope;  
* relevant context;  
* decision right exercised;  
* rationale when available;  
* supersedes / superseded by.

The **decision** is the act of choosing.

The **Decision Record** is the persistent representation of its result and provenance.

**Agent behavior enabled**

The agent can distinguish something already decided from:

* an open question;  
* a suggestion;  
* an unresolved option.

It can also determine whether a later action is consistent with the current decision state.

---

## **5.4 Rule**

A standing condition that constrains, requires, or permits behavior within a defined scope.

Examples:

> Supplier changes up to a 10% price increase may be approved by Procurement.

> Completed installations require photographic evidence.

> Expenses above \$5,000 require Finance approval.

Typical properties:

* condition;  
* consequence or requirement;  
* scope;  
* effective period;  
* source;  
* status.

**Agent behavior enabled**

The agent can:

* determine what rule applies to a situation;  
* identify when authorization is required;  
* explain why an escalation is necessary;  
* detect when an intended action would require an exception.

  ### **Agreements, policies and protocols**

An **Agreement**, **Policy**, or **Protocol** may be the source of one or several Rules.

They should not automatically be treated as equivalent concepts.

For v0.1, Concordia only needs to preserve their source where relevant rather than model each as a universal primitive.

---

## **5.5 Role**

A recognized organizational capacity that may be held by a person.

Examples:

* Procurement;  
* Engineering Reviewer;  
* Project Lead;  
* Treasurer.

Typical properties:

* name;  
* holder(s);  
* scope;  
* effective period.

**Agent behavior enabled**

The agent can interpret actions and relationships based on organizational capacity rather than only personal identity.

---

## **5.6 Evidence Reference**

A reference to information used to support a claim, verification, or state transition.

Examples:

* photograph;  
* document;  
* checklist;  
* pull request;  
* measurement;  
* signed approval.

Evidence itself may remain in an external system such as Drive, GitHub, Odoo, or another repository.

Typical properties:

* source;  
* location;  
* related claim or verification;  
* timestamp;  
* actor where relevant.

**Agent behavior enabled**

The agent can distinguish between:

> someone reporting that something happened

and:

> information existing that supports that claim.

---

# **6\. Relations**

## **6.1 Responsibility Assignment**

A relationship connecting a person or role to an ongoing responsibility.

Example:

`Procurement → responsible for → replacement of incorrect materials`

This differs from assignment of a specific Work Item.

A responsibility may exist before any task has been created.

**Agent behavior enabled**

When something happens, the agent can determine who should respond even if no Work Item currently exists.

---

## **6.2 Decision Right**

A relationship defining who may make a class of decisions within a particular scope and under specified constraints.

Example:

`Procurement → may change supplier → within Project Purchasing → if price increase ≤10%`

Typical components:

* holder;  
* decision domain;  
* permitted action;  
* scope;  
* constraint;  
* escalation path;  
* source.

**Agent behavior enabled**

The agent can:

* tell someone whether they may decide directly;  
* identify when consultation or approval is required;  
* route a decision to the appropriate person or role;  
* avoid escalating decisions unnecessarily.

Decision Right is a central candidate primitive in Concordia.

---

## **6.3 Dependency**

A relationship in which one activity, outcome, or condition depends on another.

Example:

`Installation scheduling → depends on → Client availability confirmation`

**Agent behavior enabled**

The agent can determine:

* what is preventing progress;  
* which upstream action requires follow-up;  
* who should be contacted.

A **blocker** does not require a separate primitive in v0.1.

`Blocked` can be represented as derived state when an unresolved Dependency prevents progress.

---

# **7\. Events**

Events describe things that happened.

They may modify Coordination State.

Candidate core events include:

### **Commitment Made**

A person or role explicitly assumes a Commitment.

### **Decision Made**

A decision is taken and produces or updates a Decision Record.

### **Responsibility Assigned**

A Responsibility Assignment is created or changed.

### **Work Reported Complete**

Someone reports that a Work Item or expected outcome has been completed.

This does not necessarily mean it has been verified.

### **Verified**

An authorized verifier confirms that specified criteria have been satisfied.

### **Amended**

An existing record, Rule, Decision Right, Commitment, or other relevant state is intentionally changed.

### **Overridden**

Someone intentionally departs from an applicable Rule or expected process under recognized authority.

### **Resolved**

A previously unresolved dependency, issue, or condition no longer prevents progress.

---

# **8\. Derived State**

Not every useful coordination concept requires persistent identity.

Some conditions can be derived from existing information.

Examples:

### **Blocked**

A Work Item cannot currently progress because a required Dependency remains unresolved.

### **Overdue**

A Commitment or Work Item has passed its expected date or condition without completion.

### **Awaiting Verification**

Work has been reported complete but the required Verification has not occurred.

### **Needs Escalation**

The intended action exceeds the relevant person's Decision Right.

### **Unresolved Dependency**

A required upstream condition has not yet been satisfied.

Derived state allows the agent to determine **when intervention is warranted** without creating unnecessary primitives.

---

# **9\. Verification**

Verification is distinct from execution.

Example:

> Diego reports that the installation is complete.

This may produce:

`Work Reported Complete`

but not:

`Verified`

Verification may require:

* explicit criteria;  
* Evidence References;  
* an authorized verifier;  
* a Verification event.

Example:

`Mariana → verifies → Installation #34 → using checklist + photos`

**Agent behavior enabled**

The agent can trigger the appropriate review step rather than treating self-reported completion as final.

### **Acceptance**

Acceptance may eventually need to be distinguished from Verification.

For example:

* Engineering verifies that work meets technical requirements.  
* The client accepts the completed work.

This distinction remains outside the v0.1 core until a use case demonstrates that it changes agent behavior.

---

# **10\. Exceptions and Overrides**

An **exception** is a condition in which the normal Rule does not apply or cannot be followed as expected.

An **override** is the deliberate action of departing from or superseding the expected Rule or process.

Example:

> Engineering decides that a minor installation deviation can be corrected during the next scheduled visit instead of reopening the current job.

A meaningful override should preserve:

* applicable Rule;  
* actual action;  
* actor;  
* Role;  
* relevant Decision Right;  
* rationale;  
* timestamp;  
* resulting state.

**Agent behavior enabled**

The agent can preserve flexibility without falsely recording that the normal Rule was followed.

The agent does not independently determine whether the override is legitimate unless that determination can be made from an explicit Decision Right.

---

# **11\. Provenance**

Provenance is cross-cutting metadata attached to meaningful records, relations, events, and state changes.

Concordia should ideally be able to reconstruct:

> **Who did what, in what capacity, under what authority, when, based on what source or evidence, and what changed as a result?**

A simplified structure:

`Actor → Action → Object → Role → Decision Right → Evidence → State Change → Time`

Example:

`Mariana → verifies → Installation #34 → Engineering Reviewer → authorized verification responsibility → checklist + photos → Awaiting Verification → Verified → Oct 3`

Where possible, Concordia should reuse established provenance semantics rather than create an independent provenance ontology.

---

# **12\. Coordination loops**

Concordia does not assume a universal linear coordination lifecycle.

Different situations produce different loops.

### **Work**

`Work → Reported Complete → Verification`

### **Commitment**

`Commitment → Follow-up → Fulfillment`

### **Decision**

`Open Question / Option → Decision Made → Decision Record`

### **Dependency**

`Dependency → Blocked → Resolution`

### **Rule**

`Rule → Application`

or:

`Rule → Exception → Override`

### **Learning**

`Incident → Pattern → Reflection → Change`

These loops may overlap, nest, branch, or occur in different orders.

Concordia therefore prioritizes **events, relations, and state transitions** over enforcing a universal workflow.

---

# **13\. Example**

A field technician sends a voice message:

> “We couldn't finish the Robles installation because the electrical panel that arrived is incorrect.”

### **Existing Coordination State**

**Work Item Reference**  
Installation — Robles residence.

**Responsibility Assignment**  
Procurement → responsible for replacement of incorrect materials.

**Role**  
Ana → Procurement.

**Decision Right**  
Procurement may change supplier when the price increase is ≤10%.

### **Event**

The technician reports that installation cannot continue.

### **Interpretation**

The required component is unavailable.

### **Derived State**

`Installation → Blocked`

### **Dependency**

`Installation completion → depends on → Correct replacement panel`

### **Agent action**

The agent contacts Ana:

> “The Robles installation is blocked because the delivered panel is incorrect. Procurement is responsible for replacement. Can you confirm the replacement option and expected delivery date?”

Ana responds:

> “Another supplier has it, but it costs 18% more. Can I order it?”

### **Rule \+ Decision Right evaluation**

The relevant Decision Right permits Procurement to approve supplier changes only when the price increase is ≤10%.

### **Derived State**

`Needs Escalation`

### **Agent action**

The agent tells Ana that the option exceeds her Decision Right and routes the decision to the appropriate Finance role.

The agent does not approve the purchase.

---

# **14\. Relationship with Systems of Record**

Concordia distinguishes between:

## **Systems of Record**

Systems where operational or organizational information already lives.

Possible examples include:

* ClickUp;  
* Odoo;  
* Asana;  
* Trello;  
* Notion;  
* GitHub;  
* Drive;  
* domain-specific systems.

Different organizations may use different combinations.

There is no assumption that a project-management tool must be the primary System of Record.

---

## **Coordination Layer**

The layer that allows an agent to interpret relationships between:

* work;  
* commitments;  
* decisions;  
* rules;  
* roles;  
* responsibilities;  
* decision rights;  
* dependencies;  
* evidence;  
* provenance.

Some of this information may already exist in the organization's Systems of Record.

Some may need to be maintained by Concordia.

The architecture should allow Coordination State to be reconstructed from several sources without requiring organizations to migrate everything into a new system.

---

## **Compatibility test**

A candidate System of Record is useful to the coordination layer when it can sufficiently support some combination of:

* reading relevant state;  
* writing or updating relevant state;  
* identifying people and roles;  
* detecting meaningful changes;  
* representing or referencing relationships;  
* attaching or associating metadata;  
* linking external evidence;  
* preserving source and provenance.

Not every System of Record needs to support every capability.

The relevant question is:

> **Can the overall system reconstruct enough Coordination State for the agent to behave correctly?**

---

# **15\. Candidate concepts outside v0.1**

These concepts remain available for future evaluation but are not currently justified as core primitives.

### **Agreement**

Retained as a possible source or contextual object when two or more parties establish something together.

Not used as a generic representation for every organizational rule.

### **Policy**

May contain or generate Rules but does not currently require a universal primitive.

### **Protocol**

May describe a sequence or method of action but does not currently require a universal primitive.

### **Proposal**

Potentially useful when distinguishing proposed from decided materially changes agent behavior.

Not yet core.

### **Question**

Usually conversational or temporary state rather than persistent coordination infrastructure.

### **Signal**

Too broad to justify an independent primitive.

### **Attention**

Better treated as agent-generated or derived priority.

### **Concern**

Potentially important in consent-based governance and conflict processes, but not yet demonstrated as universally necessary.

### **Acceptance**

Potentially distinct from Verification, but requires further validation.

### **Contribution**

Outside the current coordination core.

### **Recognition**

Outside the current coordination core.

### **Value Distribution**

Outside the current coordination core.

---

# **16\. v0.1 evaluation rule**

Every proposed addition should pass three tests.

## **1\. Is the distinction necessary?**

Would collapsing it into an existing concept cause the agent to misunderstand the situation?

## **2\. What different behavior does it enable?**

Would the agent:

* retrieve;  
* ask;  
* remind;  
* route;  
* escalate;  
* verify;  
* defer;  
* record

differently because this concept exists?

## **3\. Is the terminology precise?**

Is there an established term that already describes the concept sufficiently well?

> **If a distinction does not change an action available to the agent, it does not belong in the v0.1 core.**

---

# **17\. Concordia Coordination Model v0.1**

## **Records / Entities**

* Work Item Reference  
* Commitment  
* Decision Record  
* Rule  
* Role  
* Evidence Reference

  ## **Relations**

* Responsibility Assignment  
* Decision Right  
* Dependency

  ## **Events**

* Commitment Made  
* Decision Made  
* Responsibility Assigned  
* Work Reported Complete  
* Verified  
* Amended  
* Overridden  
* Resolved

  ## **Derived State**

* Coordination State  
* Blocked  
* Overdue  
* Awaiting Verification  
* Needs Escalation  
* Unresolved Dependency

  ## **Cross-cutting context**

* Provenance  
* Actor  
* Role / capacity  
* Source  
* Time  
* Relationships between records  
  ---

  # **18\. Review question**

The purpose of v0.1 is not to establish a complete ontology of coordination.

It is to test whether this minimum structured context is enough for an agent to correctly interpret realistic coordination situations.

The review question is:

> **Given the Customer Journey we are trying to support, does this model provide enough information for an agent to behave correctly? What information is missing that would cause it to act differently, and what concept can be removed because it does not change its behavior?**

