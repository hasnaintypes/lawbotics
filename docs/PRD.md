# **LawBotics — Product Requirements Document (PRD)**

Product specification

Version 1.0

# **LawBotics**

**AI-powered Contract Intelligence & Review Platform**

A modern SaaS platform that helps lawyers and small legal teams review, understand, manage, and negotiate contracts using AI.

| Attribute             | Decision                                           |
| --------------------- | -------------------------------------------------- |
| Target market         | Small law firms and independent lawyers            |
| Initial product focus | AI contract review                                 |
| Geographic scope      | International                                      |
| Product approach      | Rebuild existing application                       |
| Architecture          | Turborepo monorepo                                 |
| Frontend              | Next.js + TypeScript                               |
| Backend               | Python + FastAPI                                   |
| Authentication        | Clerk Backend SDK                                  |
| Database              | PostgreSQL                                         |
| ORM                   | Prisma, subject to Python compatibility validation |
| Background processing | Redis + Celery                                     |
| AI orchestration      | LangGraph where useful                             |

This PRD is intended to serve as the primary product and engineering specification for rebuilding LawBotics. It defines what to build, why to build it, how users should interact with it, and how engineering should validate the implementation.

I recommend treating this as a phased product rather than trying to build every capability in the first release.

## **1. Product vision and positioning**

### **1.1 Vision**

LawBotics aims to become an intelligent contract review workspace where legal professionals can upload contracts, understand contractual risks, compare clauses, receive evidence-backed recommendations, and manage the review process from one platform.

The product should help lawyers spend less time manually reading repetitive contractual language and more time making informed legal decisions.

### **1.2 Product positioning**

**Proposed positioning:**

"Your AI-powered workspace for smarter contract review."

LawBotics should differentiate itself through:

1. Evidence-backed AI analysis.
2. Contextual contract understanding.
3. Customizable legal playbooks.
4. Interactive contract review and redlining.
5. Contract intelligence across multiple documents.
6. A simple, accessible experience for smaller legal teams.

### **1.3 Core product principles**

| Principle                | Product requirement                                          |
| ------------------------ | ------------------------------------------------------------ |
| Accuracy over automation | Never sacrifice reliability for faster AI responses.         |
| Evidence over assertions | Every AI finding must reference source material.             |
| Human control            | Lawyers approve legal recommendations and changes.           |
| Context over generic AI  | Reviews should consider contract type and playbooks.         |
| Privacy by design        | Client documents must remain protected.                      |
| Simplicity               | Avoid overwhelming lawyers with enterprise-style complexity. |
| Traceability             | Important actions and AI decisions must be auditable.        |

### **1.4 Product goals**

- Reduce manual contract review effort.
- Help lawyers identify risky or unusual clauses.
- Standardize reviews using legal playbooks.
- Make contract comparisons easier.
- Centralize contracts and their associated information.
- Enable collaboration between lawyers and reviewers.
- Create a foundation for advanced AI legal workflows.

### **1.5 Non-goals for the initial release**

The following should not be part of the initial MVP:

- Replacing lawyers or providing autonomous legal decisions.
- Full legal research across every country's legislation and case law.
- Autonomous contract negotiation with external parties.
- Complete e-signature infrastructure.
- Automated court filing.
- A general-purpose legal chatbot competing with legal research platforms.
- Autonomous approval of high-risk contractual changes.

These can be considered later when the core review experience is reliable.

## **2. Target users and personas**

### **Persona A: Independent lawyer**

**Profile:** A lawyer who manages multiple clients and reviews different types of agreements.

Needs:

- Upload and review contracts quickly.
- Understand unfamiliar clauses.
- Identify risks.
- Compare revised agreements.
- Generate review reports.
- Maintain a searchable contract history.

Pain points:

- Manually reading lengthy agreements.
- Repeatedly reviewing similar contractual language.
- Missing important provisions.
- Keeping track of contract revisions.

### **Persona B: Small law firm**

**Profile:** A small legal practice with multiple lawyers and support staff.

Needs:

- Shared contract repository.
- Multiple team members.
- Reviewer assignments.
- Internal approval processes.
- Shared clause templates.
- Client-specific document organization.

Pain points:

- Disorganized document storage.
- Inconsistent review practices.
- Limited visibility into team workload.
- Expensive enterprise legal software.

### **Persona C: Senior or supervising lawyer**

**Profile:** A lawyer responsible for reviewing work completed by junior lawyers.

Needs:

- Review AI findings.
- Review junior lawyers' decisions.
- Approve or reject suggested changes.
- Monitor pending reviews.
- Maintain an audit trail.

### **Persona D: Legal assistant / paralegal**

**Profile:** A person responsible for preparing contracts and organizing legal documents.

Needs:

- Upload contracts.
- Extract basic contract information.
- Organize documents.
- Assign reviewers.
- Track review progress.

Permissions must prevent this role from accessing restricted legal decisions or approving contracts unless explicitly authorized.

## **3. Product modules**

LawBotics should be divided into the following main modules.

## **LawBotics product architecture**

**LawBotics Workspace**

Organization and team environment

**Contract Management**

Documents, versions, parties

**AI Review Engine**

Risk, clauses, recommendations

**Review Workspace**

Annotations, redlines, comments

**Playbook Library**

Policies and approved clauses

**Contract Intelligence**

Search and comparisons

**Team Collaboration**

Assignments and approvals

**Analytics**

Risks and review activity

**Administration**

Members and permissions

### **Module 1: Authentication and organization management**

Purpose: Provide secure access to LawBotics and support multiple legal teams.

Functional requirements:

| ID      | Requirement                         | Priority |
| ------- | ----------------------------------- | -------- |
| AUTH-01 | User registration and login         | P0       |
| AUTH-02 | Password reset and account recovery | P0       |
| AUTH-03 | Email verification                  | P0       |
| AUTH-04 | Session validation through backend  | P0       |
| AUTH-05 | Organization creation               | P0       |
| AUTH-06 | Invite team members                 | P0       |
| AUTH-07 | Organization membership management  | P0       |
| AUTH-08 | Role-based access control           | P0       |
| AUTH-09 | MFA support                         | P1       |
| AUTH-10 | Organization switching              | P1       |
| AUTH-11 | SSO support                         | P2       |

Authentication requirements:

- Use Clerk for identity management.
- Use custom-designed authentication screens rather than Clerk's prebuilt UI.
- FastAPI must verify Clerk-issued session tokens.
- The backend must resolve the user and organization context.
- Never trust organization IDs or roles supplied by the frontend.
- Every protected resource must be authorized server-side.
- Support user invitations and membership lifecycle.

Roles:

| Role          | Permissions                             |
| ------------- | --------------------------------------- |
| Owner         | Full organization control               |
| Admin         | Manage members, settings and workspace  |
| Senior Lawyer | Review, assign and approve              |
| Lawyer        | Create and review contracts             |
| Paralegal     | Upload and organize documents           |
| Viewer        | Read-only access to permitted resources |

Organizations may customize permissions in later releases.

### **Module 2: Dashboard**

Purpose: Give users an overview of their contract activities.

Dashboard components:

- Total contracts.
- Contracts under review.
- Completed reviews.
- Pending approvals.
- High-risk contracts.
- Upcoming renewal dates.
- Recently uploaded documents.
- Recently updated contracts.
- Assigned tasks.
- Recent team activity.

Functional requirements:

| ID      | Requirement                     | Priority |
| ------- | ------------------------------- | -------- |
| DASH-01 | Display contract statistics     | P0       |
| DASH-02 | Display recent contracts        | P0       |
| DASH-03 | Display pending reviews         | P0       |
| DASH-04 | Display recent activity         | P1       |
| DASH-05 | Display risk distribution       | P1       |
| DASH-06 | Display upcoming deadlines      | P1       |
| DASH-07 | Filter dashboard by time period | P1       |
| DASH-08 | Organization-level analytics    | P2       |

Dashboard data must respect the user's organization and permissions.

### **Module 3: Contract management**

Purpose: Provide centralized management of contractual documents.

Contract creation methods:

- Upload an existing contract.
- Create a contract record manually.
- Create a contract from a template (later phase).
- Import contracts in bulk (later phase).

Supported initial document formats:

- PDF.
- DOCX.
- TXT.

Contract metadata:

- Contract title.
- Contract type.
- Contract status.
- Contracting parties.
- Effective date.
- Expiration date.
- Governing law / jurisdiction.
- Contract value (if applicable).
- Owner.
- Assigned reviewer.
- Tags.
- Description.
- Creation date.
- Last updated date.

Functional requirements:

| ID      | Requirement                 | Priority |
| ------- | --------------------------- | -------- |
| CONT-01 | Upload contracts            | P0       |
| CONT-02 | Create contracts manually   | P0       |
| CONT-03 | View contract details       | P0       |
| CONT-04 | Edit contract metadata      | P0       |
| CONT-05 | Delete or archive contracts | P0       |
| CONT-06 | Categorize contract types   | P0       |
| CONT-07 | Assign contract reviewers   | P0       |
| CONT-08 | Manage contract parties     | P0       |
| CONT-09 | Add tags                    | P1       |
| CONT-10 | Bulk upload                 | P1       |
| CONT-11 | Advanced filtering          | P1       |
| CONT-12 | Contract relationships      | P1       |

Contract statuses:

- Draft.
- Uploaded.
- Processing.
- Under Review.
- Review Completed.
- Pending Approval.
- Approved.
- Rejected.
- Executed.
- Archived.

The status model must support controlled transitions rather than allowing arbitrary status changes.

### **Module 4: Document management and versioning**

Purpose: Preserve document history and establish reliable relationships between AI findings and contract versions.

Requirements:

| ID     | Requirement                           | Priority |
| ------ | ------------------------------------- | -------- |
| DOC-01 | Store original uploaded documents     | P0       |
| DOC-02 | Generate document versions            | P0       |
| DOC-03 | Maintain immutable version history    | P0       |
| DOC-04 | Compare two versions                  | P0       |
| DOC-05 | Download original documents           | P0       |
| DOC-06 | Display document metadata             | P0       |
| DOC-07 | Track document processing status      | P0       |
| DOC-08 | Associate analysis with exact version | P0       |
| DOC-09 | Display document preview              | P0       |
| DOC-10 | Support scanned PDF OCR               | P1       |
| DOC-11 | Detect duplicate documents            | P1       |
| DOC-12 | Support document relationships        | P1       |

Important behavior:

Uploading a new version must not overwrite the original document.

Every analysis must be associated with the exact document version used to produce it.

For example:

- Contract version 1 receives AI review A.
- Contract version 2 receives AI review B.
- Review A remains accessible.
- The system must never display findings from version 1 as if they belong to version 2.

### **Module 5: AI contract analysis**

Core product capability

Purpose: Analyze contractual documents and produce structured, evidence-backed findings.

The AI review process should include:

1. Document ingestion.
2. Text extraction.
3. Document structure identification.
4. Party extraction.
5. Clause extraction.
6. Contract classification.
7. Risk assessment.
8. Playbook comparison.
9. Recommendations.
10. Final structured analysis.

Functional requirements:

| ID    | Requirement                              | Priority |
| ----- | ---------------------------------------- | -------- |
| AI-01 | Automatically analyze uploaded contracts | P0       |
| AI-02 | Extract contract metadata                | P0       |
| AI-03 | Identify contractual parties             | P0       |
| AI-04 | Extract clauses                          | P0       |
| AI-05 | Identify missing clauses                 | P0       |
| AI-06 | Identify risky clauses                   | P0       |
| AI-07 | Classify risk severity                   | P0       |
| AI-08 | Explain detected risks                   | P0       |
| AI-09 | Generate recommendations                 | P0       |
| AI-10 | Reference source passages                | P0       |
| AI-11 | Generate an overall risk assessment      | P0       |
| AI-12 | Allow users to rerun analysis            | P1       |
| AI-13 | Support custom analysis instructions     | P1       |
| AI-14 | Compare findings between versions        | P1       |
| AI-15 | Support configurable review profiles     | P1       |

Risk levels:

- Critical.
- High.
- Medium.
- Low.
- Informational.

Each finding should contain:

- Finding title.
- Risk category.
- Severity.
- Explanation.
- Source text.
- Document version.
- Page number, when available.
- Clause reference.
- Potential impact.
- Suggested action.
- Suggested replacement language, when appropriate.
- Confidence or evidence quality indicator.
- Review status.

AI findings must be presented as recommendations requiring human verification, not as definitive legal conclusions.

**Important:** Risk scoring must be transparent. LawBotics should explain how a score was calculated and avoid pretending that an arbitrary model-generated number is an objectively validated legal risk measurement.

### **Module 6: Interactive AI review workspace**

Core differentiation

Purpose: Make the analysis actionable rather than simply displaying an AI-generated report.

The review workspace is one of the most important screens in LawBotics.

Proposed layout:

[Floating AI-Chat Window by Louis Nguyen on Dribbble](https://images.openai.com/static-rsc-4/t7hqwuZn9JwdIJ3G2htX0nPA8x-OW1ILfabQbwkysxgX7YGrA0Wa8eDQKbmB1a5tBzq05GZgxDCRw7HkEbIcM4QBiDp0Q1W9FSur65cnCEe5Tld_2IjNzfWmhYflHIn2ZpIvpUT_uag20fH6QfHTdM-ZsN4exIZa3Ygn_NtcQOA?purpose=inline)

[dribbble.com](https://dribbble.com/shots/27770296-Floating-AI-Chat-Window?utm_source=chatgpt.com)

The workspace should have three primary areas:

**Left panel: Document navigation**

- Document pages.
- Extracted clauses.
- Search within contract.
- Risk-highlighted passages.
- Bookmarks.

**Center panel: Contract document**

- Document preview.
- Highlighted source passages.
- Clause selection.
- Inline annotations.
- Comments.
- Redline preview.

**Right panel: AI review**

- Risk explanation.
- Severity.
- Playbook comparison.
- Recommended alternative.
- AI chat.
- Accept / reject / edit recommendation.

Functional requirements:

| ID     | Requirement                     | Priority |
| ------ | ------------------------------- | -------- |
| REV-01 | Display original document       | P0       |
| REV-02 | Highlight source passages       | P0       |
| REV-03 | Navigate between findings       | P0       |
| REV-04 | View detailed risk explanations | P0       |
| REV-05 | Accept AI recommendation        | P0       |
| REV-06 | Reject AI recommendation        | P0       |
| REV-07 | Edit suggested language         | P0       |
| REV-08 | Add manual comments             | P1       |
| REV-09 | Assign findings to reviewers    | P1       |
| REV-10 | Generate redline document       | P1       |
| REV-11 | Export reviewed contract        | P1       |
| REV-12 | Track review decisions          | P0       |

Every recommendation must remain linked to its originating finding and document version.

### **Module 7: AI contract chat**

Purpose: Allow lawyers to ask contextual questions about contracts.

Example questions:

- What are the termination conditions?
- What happens if either party breaches the agreement?
- Does this agreement include an indemnification clause?
- What are the payment obligations?
- Are there any automatic renewal provisions?
- Explain this clause in simpler language.
- Compare the liability provisions in both versions.

Functional requirements:

| ID      | Requirement                                  | Priority |
| ------- | -------------------------------------------- | -------- |
| CHAT-01 | Ask questions about an individual contract   | P0       |
| CHAT-02 | Provide answers grounded in contract content | P0       |
| CHAT-03 | Cite relevant passages                       | P0       |
| CHAT-04 | Maintain conversation history                | P0       |
| CHAT-05 | Support follow-up questions                  | P0       |
| CHAT-06 | Allow multiple contract context              | P1       |
| CHAT-07 | Search organizational repository             | P1       |
| CHAT-08 | Export conversations                         | P2       |

The chat must not invent clauses or answer from general model knowledge when the question requires evidence from the uploaded contract.

If the answer cannot be established from available documents, the system must explicitly say so.

### **Module 8: Legal playbook and clause library**

Purpose: Allow legal teams to define their preferred contractual positions.

A playbook should include:

- Name.
- Description.
- Contract type.
- Jurisdiction.
- Clause category.
- Preferred language.
- Acceptable fallback language.
- Unacceptable language.
- Risk level.
- Review instructions.
- Version.
- Active/inactive status.

Example:

**Playbook example: Limitation of liability**

Category

**Liability**

Preferred position

**Capped liability**

Risk level

High

**Review instructions**

Flag unlimited liability and identify whether exceptions exist for confidentiality, data protection, fraud, and indemnification.

**AI behavior**

Compare the contract clause against the organization's approved position and explain any deviations.

Functional requirements:

| ID      | Requirement                             | Priority |
| ------- | --------------------------------------- | -------- |
| PLAY-01 | Create playbooks                        | P0       |
| PLAY-02 | Edit playbooks                          | P0       |
| PLAY-03 | Create clause templates                 | P0       |
| PLAY-04 | Define preferred clause language        | P0       |
| PLAY-05 | Define fallback language                | P1       |
| PLAY-06 | Assign playbooks to contract types      | P0       |
| PLAY-07 | Support jurisdiction-specific playbooks | P1       |
| PLAY-08 | Maintain playbook versions              | P1       |
| PLAY-09 | Compare clauses against playbooks       | P0       |
| PLAY-10 | Import/export playbooks                 | P2       |

Playbook content must be organization-specific unless deliberately shared through an authorized library.

### **Module 9: Contract comparison**

Purpose: Compare contract versions or different contractual documents.

Requirements:

- Compare original and revised contracts.
- Detect inserted text.
- Detect deleted text.
- Detect modified clauses.
- Identify changes in obligations.
- Identify changes in financial terms.
- Highlight changes in termination provisions.
- Identify new risks introduced by amendments.
- Compare clauses against organizational playbooks.

Example:

A lawyer uploads an updated vendor agreement.

LawBotics identifies:

- Liability cap changed.
- Termination notice reduced.
- Automatic renewal introduced.
- Confidentiality obligations modified.

The lawyer should be able to review every change and its associated risk.

### **Module 10: Contract approvals and collaboration**

Purpose: Support internal legal review and approval processes.

Functional requirements:

| ID    | Requirement                               | Priority |
| ----- | ----------------------------------------- | -------- |
| WF-01 | Assign contracts to reviewers             | P0       |
| WF-02 | Assign review deadlines                   | P1       |
| WF-03 | Submit contracts for approval             | P0       |
| WF-04 | Approve or reject reviews                 | P0       |
| WF-05 | Require approval for selected risk levels | P1       |
| WF-06 | Add reviewer comments                     | P1       |
| WF-07 | Track approval history                    | P0       |
| WF-08 | Notify assigned users                     | P1       |
| WF-09 | Escalate overdue reviews                  | P2       |
| WF-10 | Configure approval chains                 | P2       |

Approval rules should be configurable.

For example, contracts classified as high risk may require senior lawyer approval before being marked approved.

### **Module 11: Notifications**

Notification types:

- Contract uploaded.
- Analysis completed.
- Analysis failed.
- Review assigned.
- Review deadline approaching.
- Approval requested.
- Approval completed.
- Contract updated.
- Contract expiring.
- Team member invited.

Channels:

- In-app notifications: P0.
- Email notifications: P1.
- Push notifications: P2.

Users should be able to configure notification preferences.

### **Module 12: Analytics and reporting**

Purpose: Provide visibility into contract activity and legal review operations.

Metrics:

- Total contracts.
- Contracts by type.
- Contracts by status.
- Risk distribution.
- Average review time.
- Number of flagged clauses.
- Most common risk categories.
- Pending approvals.
- Reviewer workload.
- Contract expiration trends.

Functional requirements:

| ID    | Requirement                 | Priority |
| ----- | --------------------------- | -------- |
| AN-01 | Contract statistics         | P0       |
| AN-02 | Risk distribution           | P1       |
| AN-03 | Review performance          | P1       |
| AN-04 | Contract activity reporting | P1       |
| AN-05 | Date filtering              | P1       |
| AN-06 | CSV export                  | P1       |
| AN-07 | PDF review report           | P0       |
| AN-08 | Team performance reporting  | P2       |

Analytics must distinguish between AI-generated findings and findings confirmed by a human reviewer.

### **Module 13: Contract repository and search**

Purpose: Make contracts and their contents searchable.

Search capabilities:

- Search by contract title.
- Search by parties.
- Search by contract type.
- Search by date.
- Search by status.
- Search by extracted clauses.
- Search by risk category.
- Natural-language search across contract content.

Examples:

- Find contracts containing unlimited liability.
- Find all contracts with automatic renewal.
- Find vendor contracts with no termination-for-convenience clause.
- Find agreements governed by English law.

The initial version should prioritize reliable keyword and metadata search. Semantic search can be introduced progressively.

### **Module 14: PDF reports and exports**

Users should be able to generate professional reports containing:

- Contract information.
- Parties.
- Overall risk assessment.
- Key findings.
- Risk severity.
- Relevant source passages.
- Recommendations.
- Review decisions.
- Reviewer information.
- Analysis date.
- Document version.

Exports:

- PDF analysis report.
- Original PDF.
- Reviewed DOCX (later phase).
- CSV metadata export.

A report must clearly distinguish AI suggestions from human-approved decisions.

### **Module 15: Platform administration**

Purpose: Give LawBotics operators control over the SaaS platform.

Admin capabilities:

- View registered organizations.
- View user accounts.
- Manage subscriptions.
- Monitor platform usage.
- Monitor AI processing jobs.
- Review system errors.
- Manage subscription plans.
- Manage feature availability.
- View platform-level analytics.
- Suspend accounts where authorized.
- Investigate security incidents.

Administrative access must be separately protected and audited.

Admin users must not automatically receive unrestricted access to confidential contract contents. Any exceptional access must be explicitly authorized, limited, and recorded.

## **4. Product navigation and information architecture**

The main SaaS application should have a simple sidebar.

**LawBotics**

**WORKSPACE**

Dashboard

Contracts

Documents

AI Reviews

Playbooks

Workflows

Team

**INSIGHTS**

Analytics

Notifications

**PREFERENCES**

Settings

Billing

The navigation should adapt to user permissions.

## **5. Critical user journeys**

These workflows should guide the first implementation.

### **Journey A: Upload and analyze a contract**

1. **Open contracts**

   User navigates to the contracts page.
2. **Upload document**

   User selects a PDF or DOCX file.
3. **Enter contract details**

   User provides metadata or allows AI extraction to populate it.
4. **Start AI analysis**

   The backend creates an asynchronous processing job.
5. **Process document**

   Worker extracts content, clauses, parties, and contractual information.
6. **Evaluate risks**

   AI analyzes clauses and checks applicable playbooks.
7. **Display results**

   User receives a notification and opens the review workspace.
8. **Review findings**

   User examines evidence, recommendations, and risks.
9. **Complete review**

   User records decisions and generates a review report.

### **Journey B: Review an AI finding**

1. Lawyer opens an AI finding.
2. LawBotics highlights the relevant source passage.
3. Lawyer reads the risk explanation.
4. Lawyer checks the relevant playbook position.
5. Lawyer examines the proposed replacement.
6. Lawyer accepts, rejects, or edits the recommendation.
7. LawBotics records the decision.
8. The review status is updated.

### **Journey C: Compare contract versions**

1. User opens an existing contract.
2. User uploads a revised version.
3. LawBotics creates a new immutable version.
4. The document comparison process identifies changes.
5. AI assesses the impact of important changes.
6. User reviews differences.
7. User records decisions and completes the review.

### **Journey D: Team review and approval**

1. Lawyer uploads a contract.
2. Lawyer assigns another team member.
3. Assigned member reviews the contract.
4. Review is submitted for approval.
5. Senior lawyer checks findings and decisions.
6. Senior lawyer approves or rejects.
7. The system records the approval and notifies relevant members.

## **6. AI architecture and processing requirements**

AI quality is central to LawBotics. This area deserves its own engineering specification.

### **6.1 Processing pipeline**

```plaintext
Contract Upload
      |
      v
Document Storage
      |
      v
Job Creation (Redis)
      |
      v
Document Processing Worker
      |
      v
Text Extraction / OCR
      |
      v
Document Structure Detection
      |
      v
Party & Metadata Extraction
      |
      v
Clause Extraction
      |
      v
Contract Classification
      |
      v
Playbook Evaluation
      |
      v
Risk Assessment
      |
      v
Recommendation Generation
      |
      v
Evidence Validation
      |
      v
Database Persistence
      |
      v
Notification to User
```

### **6.2 AI processing principles**

- Use structured model outputs validated against schemas.
- Preserve the relationship between extracted content and original pages.
- Separate extraction from risk evaluation.
- Avoid using one enormous prompt for the entire workflow.
- Store prompt and model versions.
- Store analysis execution status.
- Support retries for transient failures.
- Avoid duplicate processing through idempotency.
- Validate citations against actual extracted document text.
- Keep AI findings immutable once an analysis run is completed; create a new run when analysis is repeated.

### **6.3 AI quality and evaluation**

Create an evaluation dataset containing contracts reviewed by qualified legal professionals.

Measure:

| Metric                 | Purpose                                         |
| ---------------------- | ----------------------------------------------- |
| Extraction accuracy    | Correctly identified clauses and metadata       |
| Precision              | How many flagged findings are actually relevant |
| Recall                 | How many important risks were identified        |
| Citation accuracy      | Whether evidence supports the finding           |
| False-positive rate    | Incorrectly flagged clauses                     |
| False-negative rate    | Missed important contractual issues             |
| Recommendation quality | Legal reviewer assessment                       |
| Processing time        | User experience and infrastructure cost         |

Do not ship a new AI review model or prompt configuration without regression evaluation.

### **6.4 Human oversight**

LawBotics must not:

- Automatically accept legal recommendations.
- Automatically modify executed agreements.
- Present uncertain findings as verified legal facts.
- Invent legal authorities or citations.
- Hide the source text behind a generated explanation.
- Treat AI confidence as equivalent to legal correctness.

## **7. Technical architecture requirements**

The selected architecture is a monorepo with independently deployable applications.

| Application | Responsibility                          |
| ----------- | --------------------------------------- |
| `web`       | Public marketing website                |
| `app`       | Main SaaS application                   |
| `admin`     | Platform administration                 |
| `docs`      | Product documentation                   |
| `api`       | FastAPI business backend                |
| `worker`    | Asynchronous document and AI processing |
| `scheduler` | Recurring jobs and scheduled tasks      |

Shared packages:

- UI components.
- Design system.
- API client.
- Validation schemas.
- Type definitions.
- Shared configuration.

### **Backend responsibilities**

FastAPI owns:

- Authentication verification.
- Organization and user authorization.
- Business logic.
- Contract management.
- Document metadata.
- Review lifecycle.
- Playbooks.
- Approvals.
- Notifications.
- Analytics.
- API access.

Python workers own:

- Document parsing.
- OCR.
- AI extraction.
- AI review.
- Embedding generation.
- Document comparison.
- Long-running tasks.

Redis and Celery provide asynchronous job processing.

PostgreSQL is the source of truth. Redis must not be treated as the permanent storage for business records.

### **Database domains**

The initial database should account for these entities:

| Domain        | Main entities                                 |
| ------------- | --------------------------------------------- |
| Identity      | User, Organization, Membership                |
| Contracts     | Contract, ContractVersion, ContractParty      |
| Documents     | Document, DocumentPage, DocumentProcessingJob |
| Intelligence  | Clause, ExtractedField, AnalysisRun           |
| AI review     | Finding, Recommendation, Evidence             |
| Playbooks     | Playbook, PlaybookRule, ClauseTemplate        |
| Collaboration | ReviewAssignment, Comment, Approval           |
| Workflow      | Workflow, WorkflowExecution                   |
| Notifications | Notification, NotificationPreference          |
| Audit         | AuditLog                                      |
| Billing       | Subscription, UsageRecord                     |

Use appropriate foreign keys, indexes, unique constraints, tenant boundaries, and transaction management.

**Important implementation decision:** Validate the Python Prisma client before choosing it as the production ORM. If its capabilities or maintenance are insufficient, use SQLAlchemy 2.0 rather than forcing Prisma into the Python backend.

## **8. Non-functional requirements**

These requirements are not optional extras. They are part of the product's definition of done.

### **Security and privacy**

- Strict organization-level data isolation.
- Server-side permission enforcement.
- Encrypted transport using HTTPS.
- Encryption at rest for databases and object storage.
- Secure document download links.
- Secrets management.
- File upload validation.
- Protection against malicious documents.
- Rate limiting.
- Audit logging.
- Secure session validation.
- Configurable document retention.
- Backup and recovery procedures.
- Explicit AI-provider data handling and retention review.

Legal documents may contain highly confidential information. Do not use customer documents to train models without an explicit, properly documented authorization.

### **Performance**

Initial targets:

| Operation              | Target                   |
| ---------------------- | ------------------------ |
| Dashboard initial load | Under 2.5 seconds at p95 |
| Standard API response  | Under 500 ms at p95      |
| Contract list          | Under 1.5 seconds at p95 |
| Search                 | Under 2 seconds at p95   |
| Upload initiation      | Under 1 second at p95    |
| AI job submission      | Under 1 second at p95    |

AI analysis time will depend on document size, model provider, OCR requirements, and workload. It should be measured separately rather than hidden inside ordinary API response targets.

### **Reliability**

- Retry transient job failures.
- Dead-letter or failed-job handling.
- Idempotent job execution.
- Structured logs.
- Error monitoring.
- Database backups.
- Job status visibility.
- Recovery from interrupted processing.
- No silent document-processing failures.

### **Accessibility and usability**

- Responsive design.
- Keyboard navigation.
- Accessible forms and dialogs.
- Clear loading and processing states.
- Consistent error messages.
- Readable document previews.
- Accessible risk indicators.
- Support for long documents and large tables.

## **9. Subscription and billing requirements**

Billing can be introduced after the core product is working, but the architecture should accommodate it from the beginning.

Potential pricing dimensions:

- Number of users.
- Number of contracts.
- Number of AI reviews.
- Document processing limits.
- Storage usage.
- Advanced playbooks.
- Organization-level features.

Potential plans:

| Plan         | Intended customer     |
| ------------ | --------------------- |
| Free / Trial | Individual evaluation |
| Starter      | Independent lawyers   |
| Professional | Small legal teams     |
| Business     | Growing law firms     |

Do not finalize prices or usage limits until infrastructure costs, AI consumption, and customer willingness to pay have been validated.

## **10. Product analytics and success metrics**

LawBotics should measure whether it actually improves contract review.

### **North-star metric**

**Successfully completed, human-reviewed contract reviews per active organization per month.**

This is more meaningful than simply counting uploaded documents or AI requests.

### **Product metrics**

| Metric                              | What it measures          |
| ----------------------------------- | ------------------------- |
| Time to first review                | Onboarding effectiveness  |
| Upload-to-review completion         | Workflow success          |
| AI finding acceptance rate          | Recommendation usefulness |
| AI finding rejection rate           | Quality issues            |
| Citation verification rate          | Evidence reliability      |
| Average review duration             | Time savings              |
| Weekly active lawyers               | Product engagement        |
| Contracts reviewed per organization | Product value             |
| Team invitation rate                | Collaboration adoption    |
| Monthly organization retention      | Product stickiness        |

Track rejection reasons as well. A low acceptance rate may indicate poor recommendations, inappropriate playbook configuration, or a mismatch with actual legal practice.

## **11. MVP scope and development phases**

I recommend four development phases.

**Phase 0: Foundation**

First

Architecture and engineering foundation

- Turborepo setup.
- Next.js applications.
- FastAPI backend.
- Clerk authentication.
- PostgreSQL and ORM.
- Redis and Celery.
- CI/CD and testing.
- Organization isolation.
- Design system.

**Phase 1: Core MVP**

Highest priority

Build a usable contract review product

- Authentication and team management.
- Dashboard.
- Contract upload and CRUD.
- Document processing.
- Contract versioning.
- AI extraction.
- Risk analysis.
- Evidence-backed findings.
- Interactive review workspace.
- PDF reports.
- Basic audit logs.
- Test coverage.

**Phase 2: Advanced legal review**

Improve review quality and collaboration

- Custom playbooks.
- Clause library.
- Contextual redlining.
- Contract comparison.
- AI contract chat.
- Reviewer assignments.
- Approvals.
- Notifications.
- Team collaboration.

**Phase 3: Contract intelligence**

Expand beyond individual contracts

- Cross-contract search.
- Semantic search.
- Contract relationship mapping.
- Obligation extraction.
- Renewal tracking.
- Advanced analytics.
- Workflow automation.
- Word integration.

**Phase 4: Commercial expansion**

Scale the platform

- Subscription and usage billing.
- E-signature integration.
- Advanced team permissions.
- SSO.
- Jurisdiction-specific legal intelligence.
- Advanced AI workflow builder.
- Integrations with external legal tools.

### **MVP release acceptance criteria**

Phase 1 should not be considered complete until:

1. A user can register and create an organization.
2. An organization can invite and manage team members.
3. A lawyer can upload a supported document.
4. The document is stored securely.
5. The backend creates an asynchronous processing job.
6. The worker extracts document text and metadata.
7. AI analysis produces structured findings.
8. Each finding links to verifiable source evidence.
9. A lawyer can review and record decisions.
10. A revised contract can be stored without losing previous versions.
11. A review report can be exported.
12. Organization isolation is tested.
13. Important actions are recorded in audit logs.
14. Failed processing jobs can be retried or investigated.
15. Critical user journeys pass automated tests.

## **12. Testing and quality requirements**

Testing must be part of development from the beginning, not something added before launch.

| Test category       | Tool                | Coverage                         |
| ------------------- | ------------------- | -------------------------------- |
| Python unit tests   | Pytest              | Services, domain logic           |
| API integration     | Pytest + HTTPX      | Endpoints and database           |
| Frontend unit tests | Vitest              | Components and utilities         |
| End-to-end          | Playwright          | Complete user journeys           |
| AI evaluations      | Custom Pytest suite | Extraction and review accuracy   |
| Security tests      | Automated checks    | Permissions and tenant isolation |

Critical test scenarios:

- User cannot access another organization's contracts.
- User cannot download unauthorized documents.
- AI findings cannot be attached to the wrong document version.
- Duplicate jobs cannot create duplicate analysis results.
- Failed jobs can be retried safely.
- Unauthorized users cannot approve contracts.
- Deleted or archived documents follow the configured retention policy.
- AI-generated citations must reference actual source content.

**Release requirement:** No critical security or data-isolation failures, and all P0 workflows must pass automated tests.

## **13. Risks and dependencies**

| Risk                              | Mitigation                                         |
| --------------------------------- | -------------------------------------------------- |
| AI produces inaccurate findings   | Human review and legal evaluation datasets         |
| Incorrect legal interpretation    | Jurisdiction-aware playbooks and disclaimers       |
| Document parsing failures         | Multiple parsers, OCR and processing validation    |
| Cross-tenant data exposure        | Centralized authorization and integration tests    |
| High AI processing costs          | Usage tracking, model selection and quotas         |
| Long processing times             | Asynchronous workers and progress tracking         |
| Duplicate analysis jobs           | Idempotency and job locking                        |
| Sensitive document exposure       | Encryption, access controls and retention policies |
| Complex jurisdiction requirements | Start with explicitly supported jurisdictions      |
| ORM compatibility problems        | Validate Python Prisma support before adoption     |

## **14. Decisions still requiring product validation**

These should be resolved before the corresponding features are implemented.

| Decision                         | Current recommendation                       |
| -------------------------------- | -------------------------------------------- |
| Initial supported contract types | NDA, service agreements, vendor agreements   |
| Initial file formats             | PDF, DOCX, TXT                               |
| Initial legal jurisdictions      | Select a limited set for validated playbooks |
| Maximum upload size              | Set based on storage and processing tests    |
| AI model provider                | Keep provider configurable                   |
| Review report branding           | Organization-branded reports                 |
| Approval rules                   | Configurable, initially simple               |
| Billing model                    | Subscription plus AI usage limits            |
| E-signatures                     | Third-party integration initially            |
| Word integration                 | Later phase                                  |

For international positioning, LawBotics must not imply that one general-purpose model understands every country's contract law. Each jurisdiction-specific playbook and legal knowledge source needs its own validation and maintenance process.

## **15. Definition of a successful first release**

The first public release should demonstrate that LawBotics can reliably complete one core workflow:

**Upload → Extract → Analyze → Review → Decide → Export.**

If a lawyer can upload a contract, receive accurate and evidence-backed findings, understand why clauses were flagged, review recommendations, and produce a professional report, the product has delivered its initial value.

Everything else should build on that foundation.

## **16. Recommended implementation order**

I would organize development into these milestones:

1. **Repository foundation:** Monorepo, frontend apps, FastAPI, worker, database, Redis.
2. **Identity and tenancy:** Clerk, organizations, memberships, permissions.
3. **Contract management:** Upload, metadata, storage, versioning.
4. **AI processing:** Extraction, classification, clauses, risk analysis.
5. **Review experience:** Evidence, findings, recommendations, review decisions.
6. **Reporting:** PDF exports and audit history.
7. **Advanced review:** Playbooks, redlining, comparison, contextual chat.
8. **Collaboration:** Assignments, approvals and notifications.

The first six milestones establish the MVP. The remaining milestones expand its capabilities.

**My strongest recommendation:** Make the AI review workspace the central product experience. Dashboard, analytics, chat, and contract management should support that experience rather than become independent features competing for attention.

This PRD should be the baseline for your engineering backlog. Individual requirements can subsequently become development issues with acceptance criteria and test cases.
