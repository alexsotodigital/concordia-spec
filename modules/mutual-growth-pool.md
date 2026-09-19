# Mutual Growth Pool

**Status: Specified conceptual interface; implementations remain Experimental.**

## Purpose

Address the economic/contributive cold start: a community needs contributions to build capacity before it has liquidity to compensate them.

## Reads

Agreed contribution terms, evaluated delivery/evidence, recognition decisions, activation conditions, designated future revenue source and available distributable funds.

## Writes

Founding contribution accounts, recognized contingent units, activation evidence, allocation proposals and settlement records.

## Required objects

Contribution, Agreement, Evidence, Verification, Recognition, Contingent Claim, Policy and Settlement.

## Required relations

Explicit references from claim to contribution, verification and authorizing policy; settlement references the claim it reduces. No relation name alone creates a right.

## Allowed state transitions

Contribution proposed → agreed → performed → verified → claim recognized; claim pending → eligible under activation policy → partially/fully settled or expired under agreed terms.

## Authority gates

Issuance, valuation, activation and distribution require their adopted policy/process. A contribution promise alone earns no units.

## Human review gates

Informed participation, contested valuation, reviewer conflicts, changes to terms and any disputed eligibility or payment.

## Failure modes

Unpaid work normalized, symbolic badges mistaken for claims, promised liquidity, hidden founding privilege, perpetual claims or unilateral rewriting of recognized terms.

## Outputs / projections

Visible recognized units, status, applicable cap/sunset, paid amount and remaining balance, with activation evidence and traceable settlement.

## The mechanism already defined

MGP is a bridge from early contributions to common productive capacity and bounded
future recovery. It does not privatize the commons or grant permanent ownership.
It is different from a mature periodic reward pool. It also does not solve every
cold-start problem: purpose, demand and viable activity must still emerge.

Before work, clarify contributor, intended result, reference valuation, maximum
recognizable amount, required evidence, verifier, potential consequence and payment
conditions. Verification and authorized recognition establish a contingent claim;
a separate economic activation gate and available liquidity enable distribution.

`Verified contribution + adopted claim terms + activation conditions + distributable liquidity + authorization → possible settlement`.

A satisfied milestone does not create money. A dashboard can represent units
without a token. Units are not inherently currency, equity, votes, membership or
a guarantee of payment. The defined design uses non-transferable claims with no
additional political rights.

## Required policy dimensions

| Dimension | Community must make explicit |
| --- | --- |
| Eligibility | Which contributions and periods qualify |
| Valuation | How reference value and units are proposed, reviewed and contested |
| Cap | Maximum recovery per claim; any bounded risk premium |
| Sunset | Expiry condition and its effect on unpaid balances |
| Activation | Contribution milestone versus economic activation conditions |
| Funding source | Which revenue or surplus can fund recovery |
| Priority | Operating needs, reserves and obligations preceding distributions |
| Allocation | How available funds are divided and rounding/remainders handled |
| Exit | Stopping contribution does not erase already recognized claims, subject to agreed terms |
| Amendments | No unilateral alteration of recognized rights |
| Later contributors | How subsequent participation avoids permanent founding privilege |
| Insufficient funds | What remains pending when funds cannot meet recognized amounts |

These are parameters of a mechanism, not universal percentages. Earlier numerical
examples (such as a 1.25 cap multiplier or five-year sunset) illustrate choices;
they are not adopted Concordia defaults.

## Bounded illustrative calculation

Suppose an adopted local policy recognizes claims of 20,000, 10,000 and 10,000
accounting units and authorizes proportional distribution of 20,000 available
units after its activation conditions are met. Allocations are 10,000, 5,000 and
5,000, with corresponding balances left pending. This arithmetic illustrates one
policy; it does not establish a universal conversion to money or a legal claim.
A deployment must define its own unit conversion, caps, rounding and payment rules.

## Safeguards and representations

Participation is voluntary; risk of nonpayment must be clear; deferred work needs
limits; valuation is contestable; activation rules are agreed in advance; claims
are bounded and extinguishable. Stopping future work does not itself cancel prior
recognition. A receipt/dashboard can make this visible without a tradable asset.

A shadow ledger can illustrate the mechanism without issuing redeemable claims.
Real issuance and settlement require the community's actual adopted arrangements;
this repository does not deploy a financial contract or establish enforceability.

## Activity, recognition and claims

A launcher can begin with an empty ledger and optional symbolic badges. Activity
signals do not automatically produce economic units. Gamification should make
collective progress visible, not reward every message, continuous availability or
global rankings. A badge does not grant authority unless a separate policy says so.
