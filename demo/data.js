window.DEMO_DATA = {
  "candidate": {
    "projection": {
      "current": [],
      "pending": [
        "commitment_1"
      ],
      "contested": [],
      "accepted_decisions": [],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [],
      "decisions": [],
      "challenges": []
    }
  },
  "corrected": {
    "projection": {
      "current": [],
      "pending": [
        "commitment_1",
        "commitment_2"
      ],
      "contested": [],
      "accepted_decisions": [],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        },
        {
          "id": "commitment_2",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "correction_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-21"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        },
        {
          "id": "correction_link",
          "type": "corrects",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_2",
          "target": "commitment_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [],
      "decisions": [],
      "challenges": []
    }
  },
  "reviewed": {
    "projection": {
      "current": [],
      "pending": [
        "commitment_1",
        "commitment_2"
      ],
      "contested": [],
      "accepted_decisions": [],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        },
        {
          "id": "commitment_2",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "correction_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-21"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        },
        {
          "id": "correction_link",
          "type": "corrects",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_2",
          "target": "commitment_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [
        {
          "id": "review_1",
          "target": "commitment_2",
          "reviewer": "maya",
          "purpose": "transcription_accuracy",
          "source_ref": "correction_1"
        }
      ],
      "decisions": [],
      "challenges": []
    }
  },
  "adopted": {
    "projection": {
      "current": [
        "commitment_2"
      ],
      "pending": [
        "commitment_1"
      ],
      "contested": [],
      "accepted_decisions": [
        "decision_1"
      ],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        },
        {
          "id": "commitment_2",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "correction_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-21"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        },
        {
          "id": "correction_link",
          "type": "corrects",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_2",
          "target": "commitment_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [
        {
          "id": "review_1",
          "target": "commitment_2",
          "reviewer": "maya",
          "purpose": "transcription_accuracy",
          "source_ref": "correction_1"
        }
      ],
      "decisions": [
        {
          "id": "decision_1",
          "target": "commitment_2",
          "actor": "lee",
          "role": "coordinator",
          "policy_ref": "policy_1",
          "scope": "report_project",
          "action": "adopt_revision",
          "at": "2026-09-15T13:00:00Z",
          "outcome": "approved",
          "source_ref": "adoption_1",
          "previous": null,
          "change_relation": null
        }
      ],
      "challenges": []
    }
  },
  "proposed": {
    "projection": {
      "current": [
        "commitment_2"
      ],
      "pending": [
        "commitment_1",
        "commitment_3"
      ],
      "contested": [],
      "accepted_decisions": [
        "decision_1"
      ],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        },
        {
          "id": "commitment_2",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "correction_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-21"
          }
        },
        {
          "id": "commitment_3",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-23"
          }
        },
        {
          "id": "evidence_1",
          "type": "evidence",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "description": "Link to synthetic report draft"
          }
        },
        {
          "id": "claim_1",
          "type": "claim",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "statement": "Report completed"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        },
        {
          "id": "correction_link",
          "type": "corrects",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_2",
          "target": "commitment_1"
        },
        {
          "id": "replacement_link",
          "type": "supersedes",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_3",
          "target": "commitment_2"
        },
        {
          "id": "support_1",
          "type": "supports",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "evidence_1",
          "target": "claim_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [
        {
          "id": "review_1",
          "target": "commitment_2",
          "reviewer": "maya",
          "purpose": "transcription_accuracy",
          "source_ref": "correction_1"
        }
      ],
      "decisions": [
        {
          "id": "decision_1",
          "target": "commitment_2",
          "actor": "lee",
          "role": "coordinator",
          "policy_ref": "policy_1",
          "scope": "report_project",
          "action": "adopt_revision",
          "at": "2026-09-15T13:00:00Z",
          "outcome": "approved",
          "source_ref": "adoption_1",
          "previous": null,
          "change_relation": null
        }
      ],
      "challenges": []
    }
  },
  "replaced": {
    "projection": {
      "current": [
        "commitment_3"
      ],
      "pending": [
        "commitment_1"
      ],
      "contested": [],
      "accepted_decisions": [
        "decision_1",
        "decision_2"
      ],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        },
        {
          "id": "commitment_2",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "correction_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-21"
          }
        },
        {
          "id": "commitment_3",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-23"
          }
        },
        {
          "id": "evidence_1",
          "type": "evidence",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "description": "Link to synthetic report draft"
          }
        },
        {
          "id": "claim_1",
          "type": "claim",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "statement": "Report completed"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        },
        {
          "id": "correction_link",
          "type": "corrects",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_2",
          "target": "commitment_1"
        },
        {
          "id": "replacement_link",
          "type": "supersedes",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_3",
          "target": "commitment_2"
        },
        {
          "id": "support_1",
          "type": "supports",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "evidence_1",
          "target": "claim_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [
        {
          "id": "review_1",
          "target": "commitment_2",
          "reviewer": "maya",
          "purpose": "transcription_accuracy",
          "source_ref": "correction_1"
        }
      ],
      "decisions": [
        {
          "id": "decision_1",
          "target": "commitment_2",
          "actor": "lee",
          "role": "coordinator",
          "policy_ref": "policy_1",
          "scope": "report_project",
          "action": "adopt_revision",
          "at": "2026-09-15T13:00:00Z",
          "outcome": "approved",
          "source_ref": "adoption_1",
          "previous": null,
          "change_relation": null
        },
        {
          "id": "decision_2",
          "target": "commitment_3",
          "actor": "lee",
          "role": "coordinator",
          "policy_ref": "policy_1",
          "scope": "report_project",
          "action": "adopt_revision",
          "at": "2026-09-16T13:00:00Z",
          "outcome": "approved",
          "source_ref": "adoption_2",
          "previous": "commitment_2",
          "change_relation": "replacement_link"
        }
      ],
      "challenges": []
    }
  },
  "challenged": {
    "projection": {
      "current": [
        "commitment_3"
      ],
      "pending": [
        "commitment_1"
      ],
      "contested": [
        "commitment_3"
      ],
      "accepted_decisions": [
        "decision_1",
        "decision_2"
      ],
      "executed": []
    },
    "graph": {
      "profile": "recurring-meeting-local-v1",
      "sources": [
        {
          "id": "policy_source",
          "text": "Synthetic local policy: the coordinator adopts report commitment revisions; challenges mark state contested without suspending effect."
        },
        {
          "id": "meeting_1",
          "text": "Maya offers to publish the report. The recorder extracts Friday."
        },
        {
          "id": "correction_1",
          "text": "Maya: I said Monday. This confirms the transcription only."
        },
        {
          "id": "adoption_1",
          "text": "Lee, acting as coordinator under policy_1, adopts the Monday commitment."
        },
        {
          "id": "meeting_2",
          "text": "Maya proposes Wednesday because a dependency is delayed. A report draft is attached and completion is claimed."
        },
        {
          "id": "adoption_2",
          "text": "Lee, acting as coordinator under policy_1, accepts Wednesday."
        },
        {
          "id": "challenge_source",
          "text": "Maya questions whether the latest source was interpreted correctly."
        }
      ],
      "objects": [
        {
          "id": "recorder",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Recording agent"
          }
        },
        {
          "id": "maya",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Maya"
          }
        },
        {
          "id": "lee",
          "type": "actor",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Lee"
          }
        },
        {
          "id": "editor",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Editor"
          }
        },
        {
          "id": "coordinator",
          "type": "role",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "label": "Coordinator"
          }
        },
        {
          "id": "agreement_1",
          "type": "agreement",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Prepare the community report"
          }
        },
        {
          "id": "commitment_1",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-18"
          }
        },
        {
          "id": "commitment_2",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "correction_1"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-21"
          }
        },
        {
          "id": "commitment_3",
          "type": "commitment",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "statement": "Publish report",
            "due_date": "2026-09-23"
          }
        },
        {
          "id": "evidence_1",
          "type": "evidence",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "description": "Link to synthetic report draft"
          }
        },
        {
          "id": "claim_1",
          "type": "claim",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_2"
          },
          "content": {
            "statement": "Report completed"
          }
        }
      ],
      "relations": [
        {
          "id": "occupancy_1",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "maya",
          "target": "editor"
        },
        {
          "id": "occupancy_2",
          "type": "occupies",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "lee",
          "target": "coordinator"
        },
        {
          "id": "creates_1",
          "type": "creates",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "agreement_1",
          "target": "commitment_1"
        },
        {
          "id": "responsibility_1",
          "type": "responsible_for",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "editor",
          "target": "commitment_1"
        },
        {
          "id": "correction_link",
          "type": "corrects",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_2",
          "target": "commitment_1"
        },
        {
          "id": "replacement_link",
          "type": "supersedes",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "commitment_3",
          "target": "commitment_2"
        },
        {
          "id": "support_1",
          "type": "supports",
          "schema_version": "0.1",
          "status": "proposed",
          "created_at": "2026-09-15T12:00:00Z",
          "created_by": "recorder",
          "provenance": {
            "source_ref": "meeting_1"
          },
          "source": "evidence_1",
          "target": "claim_1"
        }
      ],
      "policy": {
        "id": "policy_1",
        "scope": "report_project",
        "action": "adopt_revision",
        "authorizer_role": "coordinator",
        "valid_from": "2026-09-01T00:00:00Z",
        "valid_until": "2026-10-01T00:00:00Z",
        "source_ref": "policy_source",
        "challenge_effect": "mark_contested_keep_effect"
      },
      "occupancy_validity": [
        {
          "relation_id": "occupancy_2",
          "valid_from": "2026-09-01T00:00:00Z",
          "valid_until": "2026-10-01T00:00:00Z"
        }
      ],
      "reviews": [
        {
          "id": "review_1",
          "target": "commitment_2",
          "reviewer": "maya",
          "purpose": "transcription_accuracy",
          "source_ref": "correction_1"
        }
      ],
      "decisions": [
        {
          "id": "decision_1",
          "target": "commitment_2",
          "actor": "lee",
          "role": "coordinator",
          "policy_ref": "policy_1",
          "scope": "report_project",
          "action": "adopt_revision",
          "at": "2026-09-15T13:00:00Z",
          "outcome": "approved",
          "source_ref": "adoption_1",
          "previous": null,
          "change_relation": null
        },
        {
          "id": "decision_2",
          "target": "commitment_3",
          "actor": "lee",
          "role": "coordinator",
          "policy_ref": "policy_1",
          "scope": "report_project",
          "action": "adopt_revision",
          "at": "2026-09-16T13:00:00Z",
          "outcome": "approved",
          "source_ref": "adoption_2",
          "previous": "commitment_2",
          "change_relation": "replacement_link"
        }
      ],
      "challenges": [
        {
          "id": "challenge_1",
          "target": "commitment_3",
          "source_ref": "challenge_source"
        }
      ]
    }
  },
  "unauthorized": {
    "error": "Wrong authorizing role"
  }
};
