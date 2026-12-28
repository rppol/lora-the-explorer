# Dropped ideas

run-again-from-the-top | the clip replay-reads-the-log (llm) shows the same idea; its marker is now in backend/durable_execution_and_workflows/durable_execution_and_workflows.md and technologies/temporal_durable_execution/temporal_durable_execution.md
append-only-at-the-right-place | the clip lost-answer-doubles-a-piece (hld) shows the same idea, and its marker is already in backend/file_upload_and_media_handling/file_upload_and_media_handling.md at 6.4
task-waits-thread-works-on | waiting-thread-leaves-its-carrier (backend) shows the same: the task gets off, the thread runs the next one, the task comes back; its marker is now also in cs_fundamentals/processes_threads_and_context_switching (section 7, Java virtual threads)
old-readers-keep-the-old-page | database/clips/copy-on-write-tree shows the same mechanism step by step (copy, one pointer moves, the old reader goes on in the old version, the old pages are free when it is done), and idle-transaction-blocks-vacuum shows the reader that holds up the cleanup. No marker: the page says that RCU copies the whole structure, the clip copies one path of a tree
sender-waits-for-the-answer | window-used-up-sender-waits (backend) shows the same idea with the same 64 KB window, its marker is on the page already (4.3)
two-writes-wait-for-each-other | two-waits-make-forty-ms (backend) shows the same idea, its marker added to cs_fundamentals/networking_fundamentals (section 13, TCP_NODELAY)
maybe-here-or-surely-not | hld/full-filter-says-seen-to-all shows it (bits of a link, an empty bit is a sure no, all bits set by others is a false yes) and database/lsm-read-skips-files shows no and maybe; marker full-filter-says-seen-to-all added at Pitfall 1 of the page
lost-update-last-item | hld/clips/last-item-sold-twice.clip shows the same race and the same fix; its marker is now also in database/database_fundamentals/database_fundamentals.md (section 14)
read-your-own-write | hld/own-write-missing-on-replica shows it (lost write, position kept, read goes to a copy at that position), and backend/removed-user-read-from-an-old-copy shows the wait at the copy; marker own-write-missing-on-replica added to database/replication_and_high_availability
last-write-wins-clock-skew | hld/last-write-wins-clock shows the same mechanism; its marker is already in section 10 of consistency_models_and_consensus.md
two-phase-commit-blocks | hld/coordinator-dies-after-votes shows the same steps; its marker is now in database/distributed_transactions/distributed_transactions.md section 5
saga-undo-in-reverse | hld/saga-undoes-backwards shows the same mechanism; its marker is now in database/distributed_transactions/distributed_transactions.md section 5
outbox-one-commit | hld/outbox-one-transaction shows the same steps with the second copy; its marker is now in database/distributed_transactions/distributed_transactions.md section 5
one-more-shard-moves-most-keys | hld/ring-one-server-leaves shows the same mechanism (remainder rule against ring); its marker is now in database/sharding_and_partitioning/sharding_and_partitioning.md section 6, and many-points-share-the-load is at "Virtual nodes"
rename-column-two-versions | hld/rename-a-field-in-three-steps shows the same mechanism (add beside the old one, fill both, move the readers one by one, remove); its marker is now in database/database_migrations_zero_downtime/database_migrations_zero_downtime.md section 3, below the state diagram
ghost-table-catch-up-swap | same mechanism as hld/online-table-copy-swap (page of rows plus stream of live writes) and hld/split-shard-while-live (copy, catch up, short stop, switch, old one goes). No marker: they show row versions and shards, which the gh-ost text does not use; the flowchart stays
trigger-for-new-backfill-for-old | same mechanism as hld/online-table-copy-swap and hld/split-shard-while-live (live writes follow, a job copies the old rows, both meet, then the names change); the task file already preferred the ghost table idea, which database-05 dropped for the same reason. No marker: those clips show row versions and shards, which this page does not have
lease-brings-the-job-back | hld/lease-ends-before-the-job shows it (slow worker: the job runs again, "still working" extends the lease, a dead worker: B takes over when the lease ends); its marker is now in database/case_studies/design_job_queue_on_postgres/design_job_queue_on_postgres.md section 4.2
spanner-waits-out-the-doubt | hld/commit-waits-for-the-clock shows it (band, late end as the stamp, wait until the band is past it); its marker is already in database/newsql_and_distributed_sql/newsql_and_distributed_sql.md
copies-far-apart-writes-slow | database/raft-commit-at-second-answer shows the mechanism (the answer of the nearest copy that makes a majority sets the time: 2.5 ms with near copies, 95.5 ms with far ones); its marker is now in database/case_studies/design_global_multiregion_oltp/design_global_multiregion_oltp.md section 2, below the layouts
skip-list-express-lane | hld/rank-by-adding-the-jumps shows the same walk (top lane, too far, one lane down, few stops); its marker is now in database/key_value_stores/key_value_stores.md section 5 and database/redis_internals/redis_internals.md 4.7
two-id-lists-one-walk | database/merge-join-two-marks shows the same walk (two sorted lists, the lower mark moves, equal ones go out, no mark goes back) and cs_fundamentals/two-pointers has the marks too; no marker, because that clip speaks of customers and orders
every-shard-sends-its-top | hld/each-shard-sends-its-full-top shows why a shard must send its full top, and database/offset-counts-keyset-seeks shows the cost of a deep page and the cursor; marker of the first is now in database/search_engines/search_engines.md (Deep Pagination Problem)
cleanup-removes-a-running-write | same mechanism as devops/sweep-races-a-push (a cleanup without an age limit removes a part of an unfinished write, the finished list names a lost file, a limit keeps it). No marker: that clip shows a container registry and its words do not fit pitfall 3
low-number-commits-late | hld/cursor-skips-a-late-row shows the same loss (number 41 commits after 42, the cursor skips it) with a phone that syncs; its marker is now in database/case_studies/design_chat_message_store/design_chat_message_store.md (4.5)
fixed-log-forgets-the-late-reader | database/replica-asks-for-the-missing-part shows the same mechanism step by step (a log of fixed size, a reader that is away too long, a full copy, then a larger log); no marker, because its words are Redis words and it does not fit the MongoDB page
prune-takes-the-copied-claim | false with the default tracking of Argo CD (tracking-id annotation); built as prune-takes-the-renamed-claim, which is true in each tracking mode
alias-moves-the-pinned-model-stays | same idea as new-pods-load-whatever-the-alias-says-now (mlops); its marker is on devops/case_studies/design_ml_platform_infrastructure.md 4.7
two-zones-must-already-hold-three | same idea as zone-loss-spare-capacity, marker added to devops/disaster_recovery_and_resilience/disaster_recovery_and_resilience.md (6, Zonal shift)
new-partitions-send-the-key-elsewhere | backend clip more-lines-split-one-customer shows the same idea; its marker is now in event_streaming_operations.md 14 Fix 1
old-drain-timer-empties-the-live-slot | same mechanism as hld/old-timer-closes-too-early (an old timer acts on a newer state), and the page's code now checks the model before it empties the slot
four-tickets-never-fill-a-batch-of-eight | same idea as mlops/five-request-cap-starves-the-batch, its marker is now in 4.3 of design_ml_inference_api_fastapi.md
fresh-sdk-from-a-frozen-spec | a stale document gives a stale client, clear in the case study; which side moves first is readers-first-or-writers-first, on this page
shared-ip-spends-both-users-budget | what is in the key of the bucket, clear in two sentences; the bucket is hld/tokens-fill-the-bucket
outer-future-finishes-with-an-inner-future | a box in a box, the type in the code shows it (`CompletableFuture<CompletableFuture<Order>>`)
sign-in-sends-two-tokens-on-different-paths | two tokens for two readers, clear in two sentences, a flowchart
request-arrives-before-the-browser | the sequence diagram "PAR + RAR Combined Flow" on the page shows each step
sign-in-works-after-offboarding-breaks | a story of a broken connector, clear in words, no mechanism with a turn
one-transaction-token-two-workload-checks | the drawing in 5 shows the token on both links; the token that changes at each hop is each-hop-asks-for-a-smaller-token, on this page
request-arrives-response-stops-at-browser | keep fastapi/body-with-no-type-skips-the-preflight (planned): the server has done the work, and the browser hides the answer. The page says it in one sentence, and the flowchart in frontend_platform/cors_cookies_and_the_same_origin_model, section 5, shows both places where a call can stop. This is the closest call of the list.
successful-login-replaces-the-old-hash | clear in the paragraph (check at the old cost, then write at the new cost)
consumer-contract-travels-to-provider-ci | a document that goes from one CI to the other, a flowchart
profiler-charges-for-every-allocation | clear in three sentences (90 ns for each allocation, only one side allocates)
waiters-bypass-the-live-lock | the clip exists: hld/cache-stampede-one-refill -> caching_strategies_deep_dive/caching_strategies_deep_dive.md, "### 6.3 Distributed Cache Stampede Prevention with Lua", below the Java block. The clip shows the lock, the one refill, and the others that wait at the cache, as the code does. The page has no clip. That the wait can end too early stays in the code comment, which is clear.
one-blob-evicts-five-entries | one large thing takes the room of five small ones, clear in words
duplicate-key-forces-a-fresh-read | the sequence diagram at this heading shows the two inserts, the violation, the rollback, and the new read
profiles-get-names-before-queries | do the work once at the write, clear from the sums on the page
late-debuginfo-names-saved-frames | keep the raw data and look it up later, one sentence
one-runner-change-cuts-many-series | a new line starts when the machine changes, a still; the cause "it was not the code" is in mlops/fixed-canary-rows-show-the-judge-moved
one-author-two-post-paths | the clip exists: hld/celebrity-fan-out -> case_studies/design_feed_service/design_feed_service.md, "### 4.2 Hybrid Fan-out Strategy", below the paragraph "Celebrity users". The clip shows both paths and the feed that joins inbox and star list by time. The page has no clip. The author who crosses the limit stays in the text.
newest-post-stays-behind-the-cap | a list that is cut at 50, clear in one sentence
rank-change-rewrites-the-copies | work at the write or at the read, clear in words; the copies are in hld/celebrity-fan-out
many-erasure-requests-hit-the-same-file | arithmetic (170 TB or 1,200 rows), the block on the page shows the sum; the erase by key is restored-key-opens-old-data, on this page
held-store-keeps-the-frozen-identifiers | one task waits and the others go on, clear in the table row
a-success-receipt-sends-one-store-back | "do not trust the receipt, look yourself", clear in two sentences
tokens-reset-one-clock-and-the-other-cuts-the-line | keep fastapi/idle-timer-restarts-at-each-token (planned): the same two clocks side by side. When it is built, its marker also fits design_llm_serving_api.md, section 9, "A 60-second response timeout in a proxy killed long generations". It should then also show that the total clock can cut a healthy stream.
resume-fills-holes-between-stored-parts | "ask the store what is missing", clear in one sentence; the lost answer is hld/lost-answer-doubles-a-piece
the-object-list-misses-the-unfinished-parts | what a list shows and what it does not show, clear in one sentence with its two rules
image-crosses-without-its-signature | clear in one sentence ("copy the referrers too"); the rest is a list of what is on the disk
mirror-serves-bytes-but-cannot-resolve-tags | a capability setting in two sentences; the mirror in the page's own example has `resolve`
the-default-limit-blocks-the-request | a comparison of two numbers (700m against 500m), a still
the-victim-is-on-the-other-node | a rule for one special setup that needs anti-affinity explained first
finished-jobs-still-fill-the-quota | does not hold with the defaults: a CronJob keeps 3 successful and 1 failed Job, so finished Jobs do not pile up
two-allocators-hand-out-one-card | one sentence, no timing; two books for one card is a still
exports-join-in-the-clusterset | two lists join under one name, a still
buckets-travel-in-one-series | a comparison of two counts (2,800 or 200)
build-and-provenance-take-separate-paths | a static separation, a flowchart does it
target-leaves-a-dependent-behind | the page says it clearly several times; the later "must be replaced" result has no stated cause
proxy-holds-the-request-through-cold-start | one clear sentence
runner-pulls-through-the-firewall | the direction of a connection, clear in words
one-log-two-delivery-speeds | a fork with two timers, the diagram and the config show it
push-finishes-while-promotion-waits | an async flow, the flowchart at this heading shows it
critical-images-cross-before-the-pull | a choice between two copy modes
overlay-joins-only-matching-clusters | a join of two lists, a still
checkpoint-lands-before-the-archive-copy | a faster store takes the burst, clear in words
bad-card-sends-a-model-to-the-registry | a story, no mechanism with a turn
catalog-walks-back-to-the-callers | a graph lookup, a still
add-ons-cross-on-either-side | an order rule in one sentence; near control-plane-waits-for-old-kubelets, which is on this page
support-deadline-pulls-clusters-out-of-hold | a calendar rule
stack-traces-join-before-kafka | same mechanism as backend/two-threads-mix-the-frames (pieces of two messages mix on a shared line)
query-gets-the-email-before-redaction | the order of two steps, clear in words
hot-sample-leaves-a-full-archive | a filter on one of two copies, a still
cache-the-pointer-leave-the-data | a size limit, clear in words
reads-cross-while-writes-wait | the parts exist: failover-waits-for-check-and-ttl, and hld/lock-pause-fencing-token, which is on this page; the state diagram shows the promotion
pods-wait-at-the-syncer | "a slow copier", the same picture as syncer-copies-the-pod-to-the-host
one-dot-opens-one-request | links between three stores, a flowchart
bulk-copy-takes-its-own-link | a shared link is slower, clear in words
public-dns-is-ready-while-the-solver-waits | a config switch for one setup, one sentence
outer-queue-drops-a-deploy-before-it-reaches-the-inner-queue | newer-push-kills-the-half-done-deploy, on this page, already shows a new run that takes the place of the waiting one; the rest is a page fault, see below
pull-request-cache-returns-only-to-its-own-reruns | an access rule, a table
booked-gpus-wait-for-late-training | arithmetic on utilization
each-subnet-takes-five-addresses | a subtraction, the page shows the sum
service-name-crosses-overlapping-networks | the first half is same-pod-address-never-leaves-home, the second is "a proxy forwards"; a Q&A on the page answers it
smoke-test-prefetch-leaves-serving-files-behind | clear in three sentences; clips on this page already show the wait for a missing file
weekly-model-update-skips-the-image-push | a comparison of two layouts
only-build-output-boards-the-image | the diagram in section 5 shows it
lan-reaches-the-container-but-the-host-cannot | a kernel restriction, the page gives no cause
one-pod-event-goes-to-every-agent | a fan-out count (500 or 1)
profile-lands-before-its-index-entry | a write waits aside and is replayed, one sentence
the-failed-deploy-and-the-hotfix-go-to-different-counts | a counting rule, a table
two-signed-links-disagree-on-one-file | two hashes differ, a still; same look as extra-file-slips-past-an-open-rule-list
the-warning-leaves-before-the-evidence | advice on a deadline, a timeline
the-same-library-sends-two-findings-apart | a classification, a table
approvers-open-a-second-restore-path | a permission flow, a flowchart
reads-stay-local-while-writes-cross-zones | a static fact about two paths
one-partition-hands-out-separate-records | this page names share groups in one sentence; the home is backend/kafka_deep_dive, where many-workers-on-one-line is an idea
empty-address-blocks-stop-the-next-node | same mechanism as llm/kv-reservation-sits-empty-until-pages-come-on-demand (whole blocks are reserved, a new one is refused while most is unused)
policy-sends-its-own-writer | a configuration rule in two parts
release-record-outgrows-the-secret | a sum of sizes
custom-reference-misses-the-new-name | half of new-config-hash-rolls-the-pods, which is on this page; a wrong link is a still
import-links-the-bucket-already-there | same mechanism as rename-reads-as-destroy-and-create (state ties a name to a real object)
the-same-drain-wait-has-two-endings | the state diagram shows both endings, and budget-at-zero-stalls-the-drain is on this page
metrics-server-sends-permission-back-to-the-hub | the sequence diagram shows it
watch-cache-turns-away-the-restart-rush | four request kinds and two version gates, too much to draw
the-real-endpoint-brings-up-the-service-ip | same shape as the-kubelet-starts-the-missing-api-server (a first start that needs itself); the page explains it in two sentences
hidden-ipv4-leaves-with-the-nodes-address | two source addresses, a still
same-node-preference-has-two-fallbacks | the table states it
versions-convert-through-one-hub | a count of arrows, a still
old-invalid-field-can-stay-through-an-edit | a rule with a clear example on the page
late-child-misses-the-foreground-delete-wait | a detail of three-ways-to-delete-a-parent with a weak result
reserved-device-waits-for-the-fabric | Beta, one table row
a-running-pod-waits-to-grow | two conditions, each with a definition in one line
the-node-passes-and-the-process-still-has-to-match | the numbered flowchart shows it
the-project-grant-outlives-the-cluster | same mechanism as mlops/approval-on-a-name-covers-unseen-retrains (a right tied to a name covers what comes later); clear in three places
one-mount-stops-or-every-new-claim-waits | the reach of two faults, the diagram and its caption show it
the-scratch-disk-stays-with-the-pod | a lifetime rule, clear in words
one-mount-cannot-take-two-labels | a static conflict
the-hook-can-reach-the-port-before-it-opens | "started is not ready", clear in words; near check-gives-up-before-the-app-boots
the-leaders-success-stops-the-workers | one sentence
the-slow-pull-holds-off-the-group-restart | same mechanism as mlops/liveness-kill-restarts-the-load-forever (a kill during a slow start, again and again)
mig-reprofile-clears-the-node | the page says it in one code comment: drain, change the cards, advertise again
cloud-takes-the-overflow-and-lets-go-first | fill here first, the rest there, clear in one sentence
the-load-balancer-opens-or-forwards-the-envelope | three paths side by side, a still; the diagram at this heading shows it
one-nat-destination-fills-the-other-keeps-going | closed-sockets-refill-the-port-pool-too-slowly is on this page, and its step 4 shows it: "Calls to API 2 still work, because each destination has its own 55,000 ports."
one-log-builds-two-search-paths | the diagram at this heading shows both paths
bloom-check-keeps-chunks-closed | same mechanism as database/lsm-read-skips-files (ask a small filter first, skip the file)
short-job-leaves-a-result-for-the-next-scrape | clear in one sentence of the table; something short between two looks is short-span-slips-between-samples
the-query-reaches-through-the-payment-span | the meaning of two operators, a tree with one marked path is a still
the-filter-arrives-after-the-series-exist | clear in one sentence (the SDK has already allocated the series)
the-exemplar-points-to-an-empty-store | clear in the sentence that it rests on
one-baggage-value-leaves-many-copies | one value on each call, clear in words
the-client-brings-the-answer-back | the clip exists: llm/the-call-ends-and-the-retry-carries-the-state -> platform_engineering_and_idp/ai_workloads_and_agent_operations.md, "What the 2026-07-28 rewrite changed, and why a platform team cares", below the table with the row "Multi Round-Trip Requests". The clip shows the same exchange, also that another server can take the second call.
the-job-keeps-going-after-scale-down | a story of three actions, clear in one sentence
the-docs-build-moves-off-the-request-path | build before or at the first request, clear in words
one-rule-takes-two-registry-lists | one template, two inputs, a still
the-policy-stays-after-its-engine-stops-reading-it | clear in one sentence: "They stay in the cluster ..., but they enforce nothing."
the-sensor-keeps-blocking-after-its-reader-exits | clear in one sentence, at two places of the page
a-decoy-read-closes-the-network-gate | clear in one sentence; the vendor docs call it "not a production policy"
the-secret-opens-on-either-side-of-apply | the diagram at this heading shows both paths
the-bill-pauses-during-the-fetch | CPU time or wall time, the numbers on the page say it
the-error-pushes-out-the-order-id | one option, clear in one sentence of the case study
the-child-shell-sends-back-output-after-failure | a line of a table of exceptions; die-never-runs-after-a-failed-apply is at this heading
the-health-check-skips-the-failing-path | clear in the one sentence that it rests on
the-format-switch-rebuilds-the-object-graph | new IDs in the whole chain, one sentence; rare in practice
the-real-page-lands-in-the-noise | a story; the page says it in one sentence
refund-changes-the-order-not-the-receipt | clear in the answer ("a receipt, not the live state"); idempotency-key-retry on this page shows the replay from memory
same-failure-one-more-request | same mechanism as zone-loss-spare-capacity, on this page (what is left must carry the load); the new part is two numbers of a table, 5.2 or 515 minutes
commit-log-clears-shared-caches | a log that feeds a fan-out of deletes, clear in one paragraph and no turn; a fan-out is a flowchart
open-sockets-fill-the-fleet | two sums and "take the larger", a comparison of counts; work in progress is littles-law-shop, on this page
fraud-credit-leaves-the-click-count | two numbers kept apart, a bookkeeping rule that is clear in words
idle-server-holds-unspent-budget | clear in one sentence of 5.2, and the page says that the lease ends by itself
bid-rate-spreads-each-release | the chart in 4.6 shows both curves, and one sentence gives the cause
wins-that-never-render | the wrong event is booked, clear in the four lines of the war story; the hold and the bill are hold-money-until-the-bill, on this page
impressions-cost-money-before-clicks | arithmetic on two prices ($1.50 or $500)
unclaimed-money-returns-from-escrow | one debit and many credits, clear in words, no turn
delete-follows-the-old-copies | "delete all copies, also those of before", clear in the paragraph below the code; the copies are in one-hot-key-many-copies, on this page
tracking-table-evicts-a-client-copy | clear in one sentence of 4.8, an edge case of a mode that the page does not choose
resume-rebuilds-the-missed-dates | a choice between two rules, clear in the comments and the text
success-goes-to-its-own-run | a join on the run date, one column of the SQL; the gate that waits for all inputs is dag-task-fires-when-its-inputs-are-ready (planned)
partition-moves-while-the-export-runs | the clip exists: hld/lease-ends-before-the-job -> case_studies/design_distributed_job_scheduler.md, "### War Story 4: A Lease TTL Shorter Than the Job's Own Runtime", below the AFTER block. The clip shows a lease that is shorter than the job, the second run, and the repair of the page: the worker renews its own lease while it works. The clip has a queue and minutes, the page a scheduler and 15 s against 20 minutes; the handover of the partition stays in the text.
partition-turns-per-batch | two layouts and a count of packets, clear in the code comment; the batch that leaves when it is full or late is an idea of ml (batch-leaves-when-full-or-late)
returning-reader-keeps-its-partition | clear in one sentence (back in time, no rebalance); what a rebalance costs is rebalance-stops-the-group, on this page
fresh-ticket-hits-an-occupied-slot | a remainder and a check, the page explains it in 4.2, in War Story 2 and in the answer; two owners of one slot is two-nodes-one-number (B idea on this page)
unused-worker-slots-move-to-live-datacenters | arithmetic (128 or 1,024), the bar chart at this heading shows it
bounce-returns-to-the-list | the page has no mailing list that sets its own return address, only "back to the envelope sender"; a flow with no turn
reply-links-keep-threads-apart | two ways to group five cards, before and after is a still
mail-detours-back-to-its-home-region | one more hop, clear in one sentence
position-polls-block-checkout | same mechanism as slow-service-takes-all-threads (one shared pool, filled by one caller, stops the other); the story is clear in words
two-tickets-share-an-estimate | a rounding detail, the page says "estimate" and gives the formula
late-letter-finds-a-deleted-anchor | letters-with-names, on this page, shows exactly this: R is deleted, keeps its name, and the offline T finds it
revert-goes-to-the-end-of-the-log | "a revert is a new edit", clear in the bullet; the log and the state at a point are replay-shows-the-past
one-parent-link-moves-the-folder | a tree before and after, the drawing at this heading shows it
wrong-file-gets-the-sync-bookmark | one bug of one client (a number saved in the wrong row), and the page tells it step by step; two devices with one file are two-offline-edits-two-files (B idea on this page)
hilbert-walk-keeps-each-step-local | two lines on a grid, a still. It is a good one: Z-order and Hilbert side by side below the first bullet, the page has no picture of them.
one-shortcut-unfolds-into-three-turns | clear in one sentence, and it is side-street-becomes-a-shortcut (B idea on this page) in reverse
five-pings-pull-the-pin-onto-the-road | clear in one sentence of 4.6 (one point can fool you, five in a line do not); a still shows it
expired-room-waits-for-the-worker | a late reply that a check refuses, clear in the paragraph; the race is lld/cancel-crosses-a-fill and hld/old-timer-closes-too-early
hotel-key-keeps-the-nights-together | which row lies on which shard, a still
turn-the-pixels-then-strip-the-tags | the order of two steps, clear in words
old-photo-moves-back-to-hot-storage | a move back at a threshold, clear in one sentence; the page gives no threshold
two-signed-urls-share-one-cache-entry | what is in the cache key, clear in two sentences; a wrong key is backend/two-companies-one-cache-key
encoded-frames-move-into-streaming-parts | one step left out, clear in words with both times (86.17 s or 0.36 s)
ring-walk-skips-a-repeat-owner | "the first N distinct machines", clear in the code and its comment; the ring with many points is many-points-share-the-load
each-restart-fails-the-other-check | the page says it in one sentence; a start that needs itself is static-init-reads-zero on this page and devops/the-kubelet-starts-the-missing-api-server
retry-limit-adds-workers | clear in one sentence of the answer (raise the retries, get two more workers)
rounded-cache-key-breaks-the-result-limit | same mechanism as backend/two-companies-one-cache-key (the key leaves out what makes two requests different)
order-event-cuts-the-count-callback | one line of a list; two arrows or one is a still
address-edit-locks-order-history | clear in words; other work that waits at a lock is backend/holder-on-the-phone-more-people-in-line
seventh-peer-adds-one-link | a count of lines, 15 or 6; the diagram at this heading shows it
undo-deletes-the-neighbor | the clip exists: hld/two-edits-one-text -> behavioral/command/command.md, "### Production Scenario: Collaborative Document Editor — Undo/Redo Command Log (100k ops/hour)", below the Java block with `InsertTextCommand` and `DocumentCommandInvoker`. The code comment there says "shift it first (operational transformation)", and the clip shows that shift. It shows an insert, not an undo.
split-gives-away-the-unread-prefix | a range cut in half for two workers, clear in the code comments; a stream splits before it reads, so the "rows still in the page" case is rare
only-the-editor-opens-the-snapshot | an access rule, clear in words; snapshot-shares-the-live-list is on this page
the-noop-still-opens-a-connection | clear in one sentence
unmatched-event-gets-a-wrapper | a fallback route, one code comment is enough
one-rule-tree-filters-in-two-places | the flowchart at this heading shows it
pass-the-order-drop-the-back-link | a link that is there or not, a still; the two code blocks show it
the-child-hook-skips-the-timer | the broken and fixed code shows it line by line
a-predicate-joins-the-query-tree | a small change in a tree, before and after is a still
one-permit-makes-the-threads-alternate | a token goes back and forth; the sequence diagram and the code pair show it
writers-move-bins-while-readers-follow | keep database/rehash-one-bucket-per-command (planned): a table grows while it works, and each visitor moves one bucket. The note in the moved bucket is the redirect of database/slot-moves-while-clients-ask (planned). This is the closest call of the list.
failed-key-stays-in-the-ready-set | the page says it in one sentence at three places; it does not say why the loop never sleeps, and that is the hard part
readiness-sends-a-notice-completion-sends-data | keep cs_fundamentals/ring-me-or-bring-it (planned), the same two sides; the sequence diagram on this page shows it too
put-and-take-pass-at-opposite-ends | one lock or two, clear in two sentences of the answer
failed-stamp-sends-the-reader-to-the-lock | keep cs_fundamentals/odd-number-means-look-again (planned): read two fields, a writer comes between, the number changed, read again. Only the lock for the second read is new.
read-resolve-swaps-the-copy-for-the-original | clear in words, one object takes the place of another
two-literals-send-threads-to-one-lock | two names for one object, clear in two sentences
empty-queue-reports-full | the clip exists: lld/queue-fills-before-the-pool-grows -> concurrency_patterns/concurrency_patterns.md, "## 10. Common Pitfalls", below "The ThreadPoolExecutor that never scaled". The clip has this case (no limit on the queue, the pool stays small). With it, the Tomcat sentence in section 7 is clear in words.
inner-race-stops-at-its-scope | the parts exist: one-call-fails-the-others-keep-running on this page, and backend/second-copy-after-a-short-wait (first answer wins, the other is cancelled); the scope tree shows the rest
one-factory-supplies-fitting-parts | two parts that fit or do not fit, a still
archers-skip-the-load-queue | pay once, copy often: clear in words, and the diagram shows it
one-clone-closes-the-other-socket | one sentence; two owners of one object is snapshot-shares-the-live-list
the-balance-read-waits-for-the-expiry-check | one limit of a design, clear in one sentence; no steps on the page
the-bus-keeps-the-inner-listener | same mechanism as self-call-skips-the-proxy (the inner object uses `this`, so the call goes past the wrapper); no marker, that clip is about a Spring cache
the-default-method-stops-at-the-wrapper | one call that ends one step too early, clear in two sentences
the-report-reads-the-discount-that-was-charged | fix-reaches-one-copy-of-three is on this page; to store the value of the moment is handler-reads-a-newer-status
swapped-ids-send-money-backwards | clear in one sentence
each-object-makes-its-own-call | the sequence diagram at this heading shows it
the-gift-label-follows-the-order | a story, no mechanism with a turn
debug-takes-the-next-ticket | the code comment says it ("skips a ticket when DEBUG is on")
a-trailing-comma-becomes-required | a slow habit of many people, clear in words
billing-cutoffs-go-around-the-engine | a story of a project
scattered-fields-join-back-into-a-row | three rows or one row, a still; the database list has that still at "EAV Anti-Pattern"
a-side-door-puts-the-newest-item-last | the class diagram and one sentence show it
theater-starts-from-one-button | the sequence diagram shows all seven calls
the-chain-sends-a-command-back | the sequence diagram shows it
two-input-orders-leave-the-same-history | clear in words; what undo needs is in undo-redo-two-stacks and snapshot-shares-the-live-list
one-branch-logs-its-size-request | clear in one sentence (wrap one node, the tree stays as it is); a value that goes up a tree is value-climbs-the-tree
one-recipe-builds-two-houses | the same calls to two builders, a still; the page says it in one sentence
one-event-copy-drops-one-gets-through | one inbox for each observer, the other half of slow-subscriber-holds-the-payment; the drop at a full inbox is one line of a list
same-hub-two-kinds-of-message | copies or an instruction, clear in the one sentence that it rests on
failed-call-skips-the-audit | clear in the code: the event comes after the call returns; the page does not speak of the failed call
two-bean-names-two-shared-instances | two names, two objects, a still
forgotten-mode-swap-keeps-the-music-playing | the page says it in one sentence; the state swap is same-call-new-answer
plugin-enters-but-has-no-visit-slot | a method that is there or not; the answer says it with the method names
new-widget-pulls-both-factories-into-the-build | "Every new widget edits every concrete factory" is enough
payment-leaves-between-polls | ask again and again or be told, clear in words and in the code before and after
jdbc-connection-crosses-the-port | one parameter in a signature, a still
stapler-change-rebuilds-the-print-client | clear in the one sentence of the Xerox story
equal-one-way-stays-separate-the-other | true one way and false the other way, one sentence; no time in it
sentinel-hits-a-fixed-list | the page says it in one sentence
jar-follows-the-child-list | it shows a fault of the page (`executeSafe()` never reads `dependencies()`), so correct the page
connections-wait-while-config-is-shared | shared or lent, clear in one sentence; the wait at an empty pool is database/slow-call-holds-the-connection (planned)
sizing-loads-the-unseen-images | the page does not speak of a layout pass; the idea rests only on one line of code, `width()` calls `load()`
adapter-sends-one-error-back-to-retry | two errors, two routes, clear in the code of the adapter
expiry-leaves-the-minimum-pointer-behind | a saved number that nobody updates, clear in one sentence of the answer
late-return-pushes-cleaning-past-pickup | three times of day, clear in words; cancel-strands-the-next-pickup is on this page
all-exits-close-and-the-draw-never-fires | a call that is missing in `makeMove`; the page says it in one sentence, and the board position is a still
one-pop-completes-two-lines | clear in the answer (the column falls one row, check each disc in it); one variant of one game
hall-panel-groups-passengers-before-boarding | group by floor before boarding, clear in one sentence
one-court-mention-opens-three-paths | a lookup by topic, clear in the code comments
one-edge-counts-for-less-between-hubs | static arithmetic of one formula, and the hub numbers on the page are impossible (two degrees of 18 with 2m = 20)
one-query-finds-nodes-and-edges | two lookups and a join, a flowchart does it
static-scenes-fill-the-frame-queue | comparison of two counts, clear in words
alarm-returns-from-a-blank-transcript | a choice between two indexes, clear in one sentence
different-chats-share-one-search | choice of a cache key, one sentence is enough; the reverse case is backend/two-companies-one-cache-key
every-pr-waits-for-four-catches | one inequality with example numbers, the code block shows it
state-notes-stop-at-different-doors | four scopes, a table does it
the-query-takes-three-roads | wiring of one framework, the code shows it
every-checkpoint-copies-the-blob | size x nodes x runs, a multiplication
wrong-type-stops-the-build | a static type check, no process
the-checker-spawns-another-checker | recursion that the page only supposes, clear in one comment
wrong-turns-make-the-router-look-cheaper | arithmetic of a mix, the block on the page shows it
one-more-token-reprices-the-request | a price step, clear in one sentence
compaction-cannot-reset-the-counter | a bug in the page code, not a lesson of the page; repair the code
the-world-moves-before-the-answer-arrives | clear in words, and llm/new-chunk-must-agree-with-what-already-ran already shows that the world moves while the model plans
the-answer-comes-before-the-question | a method for authors, clear in words
detours-vanish-from-the-step-score | what a denominator leaves out, no motion
off-type-memories-take-the-slots | one line of the page, which gives no steps
timeout-waits-for-the-worker | the page code has this bug and the page does not teach it; repair the code (side note)
parked-run-pages-the-user | a design rule, clear in words
canvas-target-takes-the-vision-path | a fallback route, the flowchart at this heading shows it
parent-waits-for-its-child | weakest of its batch: a parent call that waits for a child is clear in words
one-missing-answer-holds-the-resume | a validation rule, one sentence
approval-card-reads-the-action | clear in one code comment, and the lesson (a yes to one thing, another thing runs) is llm/draft-changes-after-the-yes; the cause differs, so no marker
only-leaf-tasks-reach-the-executor | a tree, the page draws it
root-cause-search-folds-into-one-call | before and after table of a made-up case
a-question-mark-spoils-a-correct-answer | clear in words, no mechanism inside
file-stays-in-the-first-box | two file systems, clear in one sentence
no-category-opens-the-full-catalogue | one routing rule
unfinished-path-beats-the-verified-goal | a bug in the page code; repair the code
note-sentence-jumps-to-its-audio | a product feature, clear in one sentence
contract-clauses-line-up-for-review | a table and a list of steps
hidden-mark-becomes-a-visible-notice | a legal duty in a list
the-length-head-leaves-before-rl | half a sentence in a list of fixes, two heads are a still
shuffled-rows-lose-their-matches | an id made from the position, same mechanism as devops/list-index-shifts-the-neighbours and llm/survivors-move-down-and-ids-point-elsewhere
vendor-labels-return-after-grading | a test procedure, clear in words
wrong-drafts-pass-the-reviewer | definition of a rate, a table does it
the-page-publishes-a-cart-tool | comparison of two call paths of a draft spec
paused-sandbox-keeps-the-files | one sentence on one product; the log half is llm/replay-reads-the-log
missing-grades-make-a-unanimous-vote | a bug in the page code; repair the code
full-foreign-pool-restores-the-eu-route | a bug in the page code (filter order); repair the code
chunks-stamp-one-span | many spans or one, a still shows it
empty-categories-skip-the-gate | clear in one sentence; near devops/rule-that-checks-nothing-stays-green
five-misses-open-a-category | a threshold in a workflow
the-eighth-pass-sends-the-gradients | the send step is in llm/only-one-layer-is-whole-at-a-time on the same page; the rest is "7 times no, then yes", one code comment
rebuilt-activations-meet-gathered-weights | near llm/only-one-layer-is-whole-at-a-time, and the page numbers do not add up (20 GB plus a 32 GB spike is not 78 GB)
one-file-sends-the-pr-to-security | a routing rule
the-same-failing-check-sends-two-prs-back | a policy per tier, the table does it
queue-wait-exposes-the-branch-to-more-edits | the growing wait is devops/one-more-ticket-a-week-doubles-the-wait, the rest is clear in words
the-sibling-only-runs-in-production | the page does not say it: the replay code passes one candidate, a page fault
the-same-tool-gets-two-network-maps | union or intersection, a static choice
failed-delivery-still-posts-a-review | same mechanism as hld/idempotency-key-retry (the answer comes too late, the second try does the work again, a key stops it)
dependency-change-reaches-unchanged-importers | an invalidation rule, one sentence
new-sessions-leave-before-open-sessions | a calendar plan, a table does it
home-memory-crosses-to-away-inference | it shows a contradiction of the page, not a mechanism; repair the text
identity-filter-breaks-a-distant-policy | a configuration rule in two parts (identity churn, then a selector in another namespace), too much to draw
tool-order-passes-the-pin-and-misses-the-cache | the cache half is llm/edited-tool-breaks-the-cache, the digest half is a static "sorted or not"; that clip ends with a Claude API feature, so no marker
cart-handle-crosses-connections | same mechanism as llm/the-call-ends-and-the-retry-carries-the-state (the client carries the reference to the next call); the page is clear in words
one-system-leaves-several-traces | a dedup and a list of outcomes, no motion that carries meaning
restarts-reset-the-run-counter | same mechanism as devops/agent-tries-something-new-and-no-retry-limit-counts-it (a limit per attempt never fires, one counter over all calls does)
checkpoint-burst-delays-the-collective | same result as big-flows-hash-onto-one-uplink on the same page (two loads on one cable, all GPUs wait); the rest is "a shared link is slower"
model-migration-goes-before-the-freeze | a calendar plan, a timeline table does it
one-conversation-writes-the-other-arms-memory | keep old-bundle-reads-new-memory-after-rollback: a row that one version wrote is read by the other version. It takes nothing from this entry; the grid in 4.2 already shows the A/B case
same-job-name-links-the-wrong-model | a wrong edge in a graph is a still, weak
root-span-takes-the-bundle-id-with-it | one missing attribute, clear in words; the incident is also doubtful, because tail sampling decides for a whole trace
older-explored-payments-join-the-gate | sample-size argument with weights, too much to draw
holdback-sends-real-challenges | says what each arm can measure, no mechanism with a turn
uncordon-opens-only-the-first-gate | same mechanism as devops/taint-holds-the-door-until-gpus-show, and the page already links to that page
slow-link-survives-the-split | one sentence, and "a bisection with 2-node runs" does not say which method; the "all wait for one" half exists
gpu-transfer-loses-its-source-at-failover | a reason for a design choice ("no live replica there"), no process
every-adapter-queues-at-each-new-pod | configuration default times big numbers (3,060 x 96)
missing-snapshots-hold-four-gpus | retention shorter than use, same as devops/build-record-expires-before-the-product
approval-outage-blocks-its-own-repair | the clip exists: devops/dead-webhook-blocks-every-write -> case_studies/design_an_ai_governance_and_model_inventory_platform.md, "## 9. Common Pitfalls & War Stories", below "Fail-closed webhook blocked a fraud rollback"
fixed-probes-meet-peer-failures | decision rule over several signals; the fixed-set idea is in fixed-canary-rows-show-the-judge-moved, which is about the judge, so no marker
each-candidate-gets-its-own-control-lane | allocation of buckets, a bar still shows it
shadow-tool-gets-a-fake-receipt | the clip exists: devops/mirrored-charge-bills-the-card-twice -> progressive_delivery_for_model_servers/progressive_delivery_for_model_servers.md, "### 6.6 Shadow traffic by mirroring", below the "Side effects" bullet ("a shadow refund is a real refund"). Not on the release pipeline page: the gateway there returns a simulated result, the clip uses a test bank
one-acl-patch-reaches-both-spaces | an option that the design does not choose; "one record, one patch" needs no motion
each-appended-chunk-frees-its-space | disk arithmetic, clear in one sentence of the page
each-warm-start-adds-more-trees | one growing number, 400 to 1,400
rejected-teacher-still-fills-the-label-set | a job reads a moving name, same family as new-pods-load-whatever-the-alias-says-now
one-old-label-splits-into-two-queues | a routing flow of one project, a flowchart does it
clean-piles-share-the-same-row | clear in one sentence, weak
two-extremes-join-the-slow-queue | arithmetic of a mean (0 and 4 give 2), a still shows it
three-questions-share-one-prefill | comparison of two counts, three passes or one
prompt-crosses-inside-a-trace | static path fact, clear in words
queued-decode-keeps-prefill-blocks-alive | the renewed lease is hld/lease-ends-before-the-job, the handoff is in long-prompt-stalls-every-stream and in the sequence diagram at this heading
short-prompts-skip-the-kv-handoff | a routing rule that rests on a comparison of two times
timeouts-take-the-rerun-lane | an outcome rule (INVALID or BLOCK), a table does it
repair-loop-hides-the-broken-outputs | position of a meter before or after a retry, one sentence of the page is enough
each-slice-loads-its-own-weights | division of memory, the table and a still show it
claim-cuts-a-slice-while-neighbors-run | comparison of two procedures; the feature is Beta and depends on the driver
remove-one-replica-release-one-node | a simple choice, clear in words
three-tokens-leave-in-one-chunk | one ratio (three gaps of 40 ms or one of 120), a tick still shows it; client-parser-adds-a-stall is the stronger clip on this page
last-slot-stays-open-to-the-tail | a cap rule; taking turns in one slot is already one-slot-makes-adapters-take-turns
kv-pages-make-room-for-adapter-weights | one line about an archived system, the page gives no steps
shard-status-leaves-the-workflow-object | a size limit, and the page prefers another fix
only-tensors-leave-the-converter | static isolation, a list of settings
recorded-refund-calls-stop-the-tool-release | a contract test, clear in one sentence
staging-borrows-the-missing-weights-file | a leftover file, clear in three sentences of the page
upstream-fix-misses-the-packed-template | a stale copy, no timing that matters
missing-kv-link-makes-decode-prefill-again | one changelog entry; the correct handoff is in long-prompt-stalls-every-stream
four-shards-cannot-fill-eight-ranks | static layout fact
cloned-weights-let-the-daemon-exit | detail of one load mode
late-labels-test-the-proxy | too much to draw (two lanes, a delay, a UI change, a correlation)
canary-weight-outgrows-its-replica | same mechanism as devops/zone-preference-overloads-the-lone-pod (a fixed share on one pod), and the false verdict is cold-canary-fails-the-gate-on-cache-warmth on this page
suspended-mpi-job-hits-a-sealed-jobset | upgrade note for one version
weight-buckets-bypass-the-shared-file | comparison of 70 s and 4 s; the two halves are download-then-load-waits-for-the-last-byte and seeds-take-one-copy-peers-do-the-rest
one-refresh-revokes-its-own-replacement | spring/three-tabs-one-refresh-token shows the same: a second use of the old token ends the family, the new token too; its marker is set in auth_in_the_browser.md 6.7, with 2 sentences on several tabs
the-checkpoint-takes-the-queue-with-it | technologies/the-first-barrier-takes-the-queued-records shows the same (aligned wait, unaligned copy of the queue, crash, replay); its marker is set in hld/stream_processing/stream_processing.md
one-suffix-token-swaps-per-step | The requested clip would teach an automated jailbreak procedure.
recent-months-look-clean | mlops/clips/clean-rows-turn-into-fraud-later.clip shows the same idea; its marker is now in ml/case_studies/design_fraud_detection.md (2), with one sentence on the 120-day cutoff of that page
one-layer-is-gathered-used-and-freed | llm/only-one-layer-is-whole-at-a-time shows it and is on the page already (ML.md says skip)
same-test-rows-cancel-the-shared-noise | llm clip shared-questions-cancel-out shows the same mechanism (paired comparison on the same items narrows the interval); its marker is in ml/ml_system_design/training_pipeline_design.md 14
top-pair-is-glued-and-the-counts-change | llm clip top-pair-fuses-and-the-counts-move shows the same mechanism (count pairs, glue, recount, the new symbol wins next, order at encode); its marker is in ml/natural_language_processing/tokenization_deep_dive.md (5, merge loop)
many-factors-vanish-or-blow-up | strength B, no clip with this name, the gate clip shows 0.9 over 100 steps
l2-penalty-is-shrunk-for-the-noisy-weight | no finished script by this name; the batch L1/L2 clip covers the shrink steps
good-split-pulls-the-signs-apart | existing clip uses XGBoost gradient sums and gamma rather than this page’s CART impurity example
refit-on-new-samples-and-the-curves-wobble | no finished script by this name
scaled-loss-lifts-tiny-gradients-and-a-blowup-halves-it | same mechanism in loss-scale-slides-small-gradients-into-the-fp16-window; reused on ml/training_deep_networks/training_deep_networks.md
agreeing-items-cancel-and-the-regression-shows | same idea as the finished clip shared-questions-cancel-out (llm), which uses other numbers (198 questions), so no marker here
closed-loop-client-hides-the-stall | same idea as tester-waits-with-the-server of backend-05, which that task file calls one clip for all. When it is made, its marker also fits inference_engine_operations_and_benchmarking.md below the table in 4.2
peers-serve-the-pieces-they-already-have | the same idea is in the clip seeds-take-one-copy-peers-do-the-rest (mlops-03); no marker here, because its last frame has the case-study numbers (33 TB), not the 8.96 TB of this page
rollback-misses-the-conversations-already-pinned | the clip sticky-chats-never-see-the-kill-switch shows the same idea; its marker is now also in mlops/prompt_lifecycle_and_versioning/prompt_lifecycle_and_versioning.md 6.4
tombstones-crowd-out-live-results | not true for the general case: only pgvector counts dead rows in ef_search, and only with iterative scans off (on by default since 1.0.0 of 2026-12-08); Qdrant skips deleted points, hnswlib and Lucene do not count them
callback-waits-until-the-loop-wakes | same story as lld/nearer-task-sleeps-through: a sleeper with a timer, new work comes, nobody wakes it, it runs when the old timer fires, second run with a wake-up. That marker does not fit Q5 (it explains a scheduler, not call_soon)
new-callbacks-wait-for-the-next-tick | python/event-loop-freeze, on the same page, already shows a step that joins the line during a run and runs in the next round, behind the new poll. Only the count ntodo would be new
eight-workers-one-hash-at-a-time | same picture as backend/one-core-serves-eleven-waiters (one part overlaps, the other runs in turns), and native-call-keeps-the-lock shows the lock itself
unheld-task-is-collected | same mechanism and same repair as python/value-dies-on-the-next-line: a weak link does not hold the object, it is freed, a set with a strong link keeps it. That marker does not fit here (it shows a cache, not a task)
lock-held-across-the-fetch | same mechanism as holder-on-the-phone-more-people-in-line (backend): a lock held during a slow call makes all others wait one by one, and the fix is the same, call first and lock after. No marker: that clip shows a database row lock and pods, the page a thread lock in a cache
one-next-call-pulls-one-record | same mechanism as database/volcano-one-row-per-call (the top asks, one row passes per call, no ask no work) and python-04 generator-pauses-and-keeps-its-place; the database clip shows a LIMIT on a join, so no marker on the ETL page
retry-appends-the-same-rows-twice | same as mlops/retry-writes-aside-and-commits-once; its marker is now at War story 4 of python/case_studies/design_a_streaming_etl.md, and database/external-merge-sort is at 4.7
one-default-list-fills-up-across-calls | same mechanism and same repair as lld/fresh-bean-handed-over-only-once: one object is made once at set-up, the item of each user lands in it, the fix makes a new one per call. snapshot-shares-the-live-list is close too. No marker: that clip shows Spring
two-threads-both-find-no-instance | same mechanism and same repair as hld/last-item-sold-twice (both read before one writes) and python/key-evicted-between-the-check-and-the-read (switch between check and use, then a lock around both). No marker: they show a stock and a cache
switch-lands-between-read-and-write | same mechanism as lld/two-bits-one-word-one-lost (both threads read, the older copy is written back, one change is lost) and python/key-evicted-between-the-check-and-the-read (the GIL goes over between two steps, then a lock around both); the check point is now in waiting-thread-asks-for-the-lock on this page. No marker: those clips show a Bloom filter and a cache
two-imports-each-hold-one-lock | same mechanism and same repair as database/deadlock-two-transfers (two locks in opposite order, a ring, one side is stopped, then one order for all). No marker: that clip shows two bank accounts
flattening-loses-the-delete-key | One record diagram shows where the ID disappears.
open-socket-holds-the-old-write-path | A cutover timeline shows when to drain the old socket.
refund-leaves-without-a-charge | A declined charge gives the refund nothing to reverse.
keys-without-timers-evict-live-keys | The eviction policy that selects live counters is missing.
one-lagging-row-sends-the-batch-back | A sequence diagram shows the version check and batch retry.
delist-takes-a-lane-past-the-bulk-queue | A queue diagram shows the dedicated urgent lane.
returned-connection-goes-to-the-waiter | A flowchart shows the three lookup steps and the handoff.
lag-wakes-only-the-autoscaled-worker | Two paused states and a controller rule.
two-index-maps-merge-before-the-heap | Two overlaid maps show the result before the heap read.
one-seek-per-leading-key | Arrows on a static index show each seek.
new-writes-checked-while-old-rows-scan | A lock timeline shows the scan and writes overlap.
each-item-takes-whole-blocks | Capacity rounding and a count.
one-key-stops-the-chunk-split | the clip one-key-fills-one-shard shows it, and its marker is on backend/database_types_deep_dive/database_types_deep_dive.md
published-rows-leave-the-poll-index | A table and its filtered index show which entries leave.
timer-outlives-the-worker-fleet | A sequence diagram shows who owns the timer and queues the wakeup.
checkpoint-hands-the-run-to-a-new-build | Two histories and a checkpoint arrow show the handoff.
scanner-unsubscribes-before-the-user-looks | One sentence explains why an automatic GET can unsubscribe a reader.
nested-includes-spend-one-lookup-limit | A lookup tree with a running count suffices.
newsletter-complaints-divert-password-resets | A sender timeline shows the spam penalty outlasting the campaign.
only-one-branch-comes-back-for-undo | A fan-out diagram shows which branch can undo work.
snapshot-takes-the-place-of-the-prefix | One log diagram shows the snapshot and the replay tail.
bulk-bytes-bypass-the-api | A route diagram shows which path frees the API.
unscanned-file-stops-at-promotion | the clip rule-that-checks-nothing-stays-green shows it, and its marker is on backend/file_upload_and_media_handling/file_upload_and_media_handling.md
build-fills-the-list-before-requests-arrive | An access rule with two ways to fill a list.
field-error-rides-inside-a-success-response | One response shows the error the monitor skips.
each-hop-gets-only-the-time-left | A timeline shows the shared cutoff and remaining time.
ca-pulls-renewal-forward | A timeline shows the earlier renewal and the client poll.
cold-segments-stay-on-reassignment | A storage diagram shows what moves and where old reads go.
each-leaf-adds-a-chance-to-wait | A probability chart shows how fan-out raises the chance of a slow reply.
event-breaks-the-build-cycle | A dependency diagram shows the cycle and the remaining edge.
interceptor-error-leaves-the-message-moving | One sentence states that Kafka logs the error and sends the record.
same-stack-samples-follow-two-requests | A diagram can match each sample to its thread and span.
bucket-cap-merges-neighbouring-buckets | Two bucket layouts show the same observations before and after widening.
one-writer-fills-the-dirty-backlog | A backlog chart with two thresholds shows when writes pause.
one-fault-packs-scattered-free-pages | Two memory maps show how moving pages clears a contiguous block.
each-hop-replaces-the-local-frame | A packet diagram shows which header each hop replaces.
missing-fragment-strands-the-rest | A fragment diagram shows the gap that prevents reassembly.
profiler-keeps-the-call-outside | Two method sizes and the inlining cutoff show the effect.
sample-marks-now-and-builds-later | Two marks on a timeline show where sampling and stack building happen.
catalog-copies-stop-every-search | One sentence connects per-search copies to pauses across all searches.
backfill-moves-into-its-old-slots | Two charts show the false boundary and the correct commit order.
plaintext-lands-before-encryption | A storage diagram shows the readable copy that survives key deletion.
withdrawal-needs-an-audience-replace | Before and after lists show which sync removes the recipient.
order-counts-join-as-totals | Two query plans show where grouping reduces the join input.
one-plan-takes-both-parameter-paths | A plan table shows which values lose their custom route.
more-app-pods-slow-the-database | A throughput curve shows where more connections reduce completions.
one-disk-log-splits-by-queue | A storage diagram shows one shared log feeding separate segment files.
a-binding-crosses-before-the-orders | A routing diagram shows the binding and matching messages.
same-counts-opposite-window-errors | Two marked timelines show how the same estimate misses both bursts.
post-redirect-leaves-a-get-to-reload | A sequence diagram shows which request the browser repeats.
lookahead-row-returns-on-the-next-page | Two pages and the cursor show why the extra row comes back.
search-hit-meets-the-current-price | A data flow diagram shows where the hit and price come from.
same-pod-two-paths-through-the-mesh | Two routes and a waypoint scope rule.
ready-pod-loses-one-callers-traffic | Two caller pools show the result of caller-local ejection.
health-probe-takes-the-agent-path | A route diagram shows how the rewritten probe reaches the app.
decode-waits-for-the-prompt-state | A sequence diagram shows the state transfer before decode.
sack-keeps-the-block-past-the-gap | A packet diagram shows the gap, saved block, and resend.
early-request-returns-after-the-handshake | A sequence diagram shows the refusal and retry after the handshake.
space-the-batches-before-the-wire | Two send timelines show the bursts and gaps.
one-connection-pins-ten-sockets | the clip new-pods-get-no-calls shows it, and its marker is on backend/websockets_and_sse/websockets_and_sse.md
two-wires-clear-on-the-difference | Two payment amounts show the net funding.
the-message-crosses-and-the-books-settle | A diagram shows the message and ledger paths.
the-sweep-balances-the-total-and-breaks-both-banks | A table shows both bank gaps and the pooled total.
the-hold-grows-and-the-gate-stays-put | A timeline shows the fixed deadline and fresh hold.
the-network-approves-while-the-issuer-is-away | A sequence diagram shows the approval and later advice.
the-cheaper-lane-drops-the-costlier-sales | Two cost calculations show where the route choice flips.
one-payment-waits-for-two-calendars | A calendar shows the first shared business day.
tuesdays-wire-leaves-on-monday-night | One clock and business date show the cutoff.
each-currency-needs-its-own-pair | A table shows which entries balance per currency.
cash-matches-before-the-owner-is-known | A diagram shows which transfer matches the bank line.
the-last-cents-follow-the-remainders | A table shows the floors and remainder ranks.
the-missing-copy-decides-whether-to-wait | Two rules give the wait and alert conditions.
the-tip-frees-part-of-the-hotel-hold | A balance comparison shows the excess release.
the-equal-amount-closes-the-wrong-hold | A lookup diagram shows the wrong match.
one-challenge-feeds-two-psps | A sequence diagram shows the retry and processor eligibility.
captures-go-back-to-the-old-psp | A routing rule ties capture to its approval.
the-payout-joins-the-card-lines-to-cash | A diagram shows the three match layers and the fee check.
the-funding-tick-stays-in-the-log | backend/rebuilt-table-gets-todays-date` covers live clock reads during replay.
the-backstop-runs-out-and-the-winners-close | A flow diagram shows the fallback and rank order.
late-usage-takes-two-paths | A diagram shows the two periods for one late event.
one-more-call-reprices-all-the-others | A price table shows the bill on either side of the tier.
february-steals-the-billing-anchor | Four dates show how the billing day drifts.
three-way-loop-clears-at-the-ccp | The trade diagram shows novation and the net delivery.
cash-and-shares-cross-together | One rule states when both legs can settle.
default-loss-drains-funds-in-order | A waterfall table shows the draw order and amounts.
missing-change-goes-to-the-miner | Inputs minus outputs gives the fee.
child-fee-pulls-the-parent-into-the-block | A dependency diagram shows why the miner takes both.
gas-goes-in-before-tokens-come-out | One sentence gives the funding step and sweep.
one-dispute-leaves-three-money-trails | A ledger table shows the three moves and retained fee.
customer-gets-dollars-before-treasury-buys-them | Two balance sheets show the open position and the trade.
fees-wait-in-clearing | A posting diagram shows the batch move to revenue.
a-full-shard-refills-an-empty-one | A diagram shows fallback and budget refill.
the-second-publisher-keeps-the-stream-moving | One rule covers both arrival orders and either publisher stopping.
a-gap-fill-takes-the-heartbeats-place | A sequence diagram shows how the receiver skips the heartbeat.
the-cancel-follows-the-old-order-id | A sequence diagram shows the late acknowledgment and stale ID.
one-device-joins-the-card-attempts | Grouped counts show which rule fires.
review-outlasts-the-authorization | A growing queue delays review past a fixed deadline.
one-event-gets-a-new-transfer-id | One retry rule explains why the old ID still fails.
the-return-request-carries-no-money | One sentence separates the request from the return payment.
two-stakes-block-the-company | An ownership graph shows where stakes reach the threshold.
the-new-list-entry-meets-old-customers | A table shows which records each query checks.
the-application-reads-the-card-ring | A data path diagram shows the copies and wakeup.
the-shared-margin-closes-both-positions | An equity and maintenance table shows the trigger.
the-wick-misses-the-liquidation-gate | A chart shows the trade price and the median against the triggers.
one-fill-closes-and-opens | One sentence gives the split at zero and its two effects.
iceberg-refill-joins-the-back | One FIFO rule explains where the refill waits.
the-close-order-escapes-at-noon | A sequence diagram shows the lost flag and the separate queue.
self-match-takes-size-without-a-trade | One rule gives the decrement and the remaining size.
equal-volume-leaves-a-different-queue | Two rows show equal fills and the surplus that breaks the tie.
a-cancel-leaves-the-best-pointer-behind | A still shows the pointer on the empty level.
the-nightly-export-copies-the-card-number | A data flow diagram shows both stores in scope.
three-fees-peel-off-before-payout | A fee breakdown shows the merchant payout.
the-freeze-follows-the-money-past-the-first-account | A transfer graph shows which accounts the trace reaches.
one-sale-falls-on-opposite-sides-of-midnight | A pair of clocks shows the different reporting dates.
the-anchor-keeps-the-old-chain-head | A still shows the live digest beside the saved digest.
the-mandate-takes-the-night-shift | A diagram links signup authentication to later renewals.
the-upgrade-trades-the-unused-days | One timeline shows the span for both invoice lines.
vat-waits-for-the-second-check | A flow diagram shows who gets a credit after the retry.
the-wire-waits-and-the-payout-splits | A flow diagram shows the split at confirmed cash.
each-sales-day-gets-its-own-release | A reserve schedule shows each batch and release date.
the-reader-sends-the-arrow-to-the-listbox | Key routing fits a diagram.
focus-falls-off-the-old-route | A sentence explains where focus goes.
logout-fans-out-and-resets-locally | Message fan-out and local reset fit a diagram.
the-browser-takes-over-the-sign-in-trip | The sign-in flow fits a sequence diagram.
the-same-slide-takes-two-rendering-paths | The two rendering paths fit a diagram.
one-promoted-layer-pulls-overlaps-with-it | Paint order fits a layer diagram.
back-brings-the-frozen-page-out-whole | Saved page state versus rebuilt state.
the-html-sink-sends-raw-text-back | The sink's type check fits a sentence.
the-message-waits-for-the-right-document | The origin check is an access rule.
the-slowest-pages-lose-their-beacons | Payload limit and missing samples fit a diagram.
hover-starts-the-download-click-opens-the-widget | Hover gives the download a head start.
the-pixel-moves-but-dom-work-comes-back | The proxy path and attribution fit a diagram.
script-trust-stops-at-the-beacon | Separate rules govern scripts and outbound requests.
the-banner-overtakes-the-product-image | The LCP marker changes once.
the-stylesheet-falls-out-at-the-bundler | The byte check misses an absent stylesheet.
a-leaf-edit-sends-the-vendor-chunk-back-over-the-wire | The chunk graph shows which cache keys change.
the-focused-button-slides-under-the-bar | A still shows the focused button under the bar.
two-paths-keep-the-removed-rows-alive | A reference graph shows both paths.
the-view-stays-with-the-detached-buffer | A sentence explains why the saved view is empty.
the-idle-tab-holds-the-old-schema-open | The open connection and upgrade wait fit a diagram.
the-record-lands-but-its-index-entry-does-not | The index accepts only valid keys.
the-same-error-leaves-two-server-states | A sequence diagram shows where each request stops.
the-browser-retries-with-the-first-party-cookie | The activation and retry fit a diagram.
two-snapshots-play-over-the-swapped-page | A storyboard shows the swap beneath the snapshots.
the-float-stays-and-the-dropdown-escapes | The two overflow states fit side by side.
the-tooltip-leaves-the-header | A layer diagram shows the paint order.
the-url-pushes-the-next-cell-out | The width floor and overflow fit a still.
the-empty-track-gives-its-space-back | The two track layouts fit side by side.
the-menu-flips-around-its-anchor | Two placements show the fallback.
the-map-and-crash-take-separate-routes | The debug ID join fits a diagram.
both-headers-pass-in-the-room-with-no-layout | The checks compare fixed coordinates.
the-fake-order-bypasses-the-client | A call diagram shows the bypassed client.
one-body-splits-before-the-first-read | A diagram shows where to split the stream.
the-stylesheet-leaves-before-the-html | A two-lane timeline shows the head start.
the-decoder-fills-the-bar-past-the-end | The numerator and denominator count different bytes.
the-browser-orders-before-the-grid-exists | The width rule explains the two downloads.
the-smaller-file-loses-at-decode | A timeline compares download and decode times.
one-letter-fetches-a-second-font-file | A range lookup explains the second fetch.
the-font-preload-misses-its-consumer | The reuse check compares request modes.
the-digit-joins-the-name | Stored and displayed order fit side by side.
the-missing-hour-splits-two-arrivals | A clock diagram shows the missing hour.
the-getter-keeps-its-original-receiver | A call diagram shows both receivers.
the-cleanup-stack-changes-hands | A stack diagram shows transfer and cleanup order.
the-native-method-falls-out-of-the-copy | The existence and enumeration checks fit a diagram.
the-first-type-rule-brings-in-the-program | The first rule pays a shared setup cost.
one-registration-keeps-the-chart-branch | An import graph shows why the branch stays.
an-accepting-parent-stops-the-reload | An import graph shows where the update stops.
the-import-map-takes-the-hash-change | A diagram shows which reference changes.
the-import-finds-a-neighbours-package | A directory tree shows what the import finds.
the-hook-reads-the-empty-dispatcher | An import diagram shows the two copies.
the-cache-miss-goes-around-the-worker | The route outcomes fit a decision table.
disk-pressure-clears-all-three-stores | One eviction removes the whole origin.
the-event-stream-holds-a-socket-slot | The socket and stream layouts fit a diagram.
the-socket-follows-the-tab-lock | The lock handoff and fan-out fit a diagram.
the-div-lands-before-the-table | The source and parsed tree fit side by side.
one-click-walks-down-and-back | The three phases fit a tree diagram.
the-buffer-crosses-and-the-handle-stays | A still shows the ownership transfer and detached handle.
the-poll-callback-sends-the-timer-around | The phase order fits a loop diagram.
the-shift-leaves-two-footprints | A still shows both footprints and their overlap.
the-hidden-page-sends-a-visit | A sentence explains why analytics waits for activation.
the-merged-book-comes-back-faster-than-it-can-open | The arrival and receive rates explain the backlog.
the-file-lock-changes-hands-but-the-cache-stays | A diagram shows the stale page surviving the lock handoff.
long-c-call-loses-its-p | Two timelines show when the slot changes hands.
one-preamble-produces-two-definitions | A build diagram shows where the copies collide.
close-rejects-senders-but-keeps-buffered-items | One sentence gives the close and drain rules.
wait-returns-before-work-registers | A short timeline shows the late registration.
or-channel-leaves-its-losing-watchers-parked | One sentence explains which watchers stay parked.
cancel-trips-a-blocked-read-deadline | A sequence diagram shows the callback waking the reader.
audit-keeps-the-trace-and-gets-a-new-clock | A branch diagram shows the shared tag and separate deadline.
slice-window-sends-append-to-a-new-array | Two array sketches show the effect of the cap.
one-rune-takes-two-byte-slots | One byte row shows the broken cut and rune boundary.
pool-cap-moves-the-outage | Compares two places where requests fail.
transaction-waits-on-its-own-lock | A wait diagram shows the cycle.
same-message-loses-the-original-error | Two boxes show which result keeps the original error.
one-extra-frame-misses-recover | Two stack sketches show where `recover` works.
returned-pointer-takes-two-paths | Two address paths show the allocation choice.
lookup-borrows-insert-keeps-the-key | One sentence gives the two copy rules.
two-slices-meet-behind-any | A table shows when equality panics.
cache-hit-takes-the-miss-road | A branch diagram shows the failed type check.
one-body-three-method-addresses | A dispatch diagram shows the method paths.
interface-slice-builds-a-second-row | Two slice layouts show the extra copy.
parse-error-dies-at-the-brace | A scope diagram shows which error the return reads.
two-locks-guard-one-map | One diagram shows both locks and the shared map.
global-work-breaks-the-ping-pong | The proposed handoffs do not establish when the check runs.
signal-inserts-a-call-into-the-loop | A control flow diagram shows the preemption path.
stack-moves-and-its-pointers-follow | Two stack layouts show the pointer repair.
unknown-field-rides-through-the-proxy | A wire diagram shows the raw bytes passing through.
one-stream-lane-closes-before-the-other | A sequence diagram shows the half-close and final status.
closing-the-body-starts-a-drain | A branch diagram shows drain and reuse or discard.
a-late-fin-splits-the-replay-path | Retry eligibility for the uploads is unspecified.
a-nil-error-sends-the-charge-back | The type tag explains every repeated retry.
two-promoted-methods-block-shutdown | One method diagram shows the tie.
two-order-ids-land-on-one-float | One number line shows both IDs rounding to the same tick.
the-handler-spends-the-write-budget | One timeline shows the remaining write budget.
the-first-body-write-sends-the-status | One sentence gives the status commit rule.
flush-walks-through-the-writer-wrapper | A wrapper diagram shows the flush path.
derived-logger-drops-the-wrapper | Two object diagrams show the lost wrapper.
new-label-sets-merge-into-overflow | A counter diagram shows which labels lose their own series.
old-buckets-merge-to-make-room | One before-and-after histogram shows the bucket merge.
same-replace-sends-two-builds-apart | A branch diagram shows which build uses `replace`.
the-delivery-log-keeps-what-gc-frees | Compares cumulative allocation with live memory.
new-goroutine-gets-the-tag-at-birth | A fork diagram shows where the label is copied.
the-write-stops-at-the-copy | Two boxes show the copy and the original.
swept-pages-take-two-roads | A diagram shows reuse and return to the OS.
index-keeps-the-lookup-and-cuts-the-mark-path | Two layouts show which pointers the collector follows.
the-last-bytes-arrive-with-eof | One sentence gives the order for handling bytes and EOF.
the-sniffed-prefix-goes-back-in-front | A stream diagram shows where the saved prefix goes.
one-more-byte-proves-the-body-is-too-large | One sentence explains the extra-byte probe.
nearby-scores-hide-on-other-shards | A sorted score strip shows the missing neighbours.
one-rendition-stops-to-save-the-rest | The queue limit alone cannot prove the delay bound.
last-picture-keeps-the-stream-moving | Repeat the last frame until a fresh frame arrives.
the-bridge-moves-the-delivery-zone | One map shows the radius and road detour.
one-missing-item-moves-the-cart | A stock check and routing diagram suffice.
stock-in-the-van-cannot-be-sold | Three stock states fit one diagram.
short-job-leaves-a-sample-behind | Two scrape marks and a gateway fit one timeline.
bucket-counts-join-before-the-percentile | A histogram shows the pooled counts and rank.
small-steps-add-up-before-the-push | One map shows the distance from the last sent position.
heartbeat-outlives-the-location-gap | Two timer tracks show the expiry gap.
one-sdk-call-opens-five-hundred-streams | One fan-out diagram shows the request count.
the-phone-holds-the-delivered-message | A display scheduling rule.
nine-shards-fit-but-the-next-zone-loss-wins | Two placement diagrams show the surviving shard counts.
delete-marker-hides-the-default-read | A version stack shows both lookup rules.
make-the-new-note-before-removing-the-old-one | Two crash snapshots show the difference.
the-private-outbid-message-escapes-the-batch | A two-path timeline shows which update survives.
the-lower-price-must-reach-the-gates-first | One stale threshold explains the rejection.
capped-user-keeps-their-place | A queue diagram shows which jobs are eligible.
expected-answer-takes-the-outside-path | The isolation diagram shows both paths.
two-books-hold-the-currency-position | A ledger table shows both balanced transfers.
nearby-pins-share-a-shard | A shard map shows which regions the query touches.
trend-takes-the-short-path | A two-path diagram shows the update cadences.
one-order-leaves-several-feed-packets | A packet strip shows why order numbers hide gaps.
fill-or-kill-walks-the-book-first | An order-book table shows the eligible supply.
one-edit-keeps-the-queue-place | Two queue snapshots show the priority rule.
halt-keeps-the-order-line-moving | A state diagram shows what a halt accepts.
new-writes-miss-old-searches | A routing diagram shows the two maps disagreeing.
the-screen-spends-the-exposure-budget | One sentence identifies the event that counts.
same-key-lands-in-different-columns | A grid shows the misaligned hash columns.
cold-timeline-splits-into-followee-reads | A fan-out diagram shows the reads per miss.
new-network-keeps-the-room-seat | A reconnection diagram shows the seat and media path.
duplicate-body-loses-its-copy-but-links-escape | A branch diagram shows how the body and links differ.
separate-site-clocks-feed-one-address | One diagram shows separate limits feeding a shared address.
seen-marks-outlive-the-frontier | A crash diagram shows the queue and seen filter diverging.
delivery-receipt-beats-the-save-receipt | A two-message timeline shows the receipt order.
public-prekey-waits-for-the-first-message | A sequence diagram shows who can be offline.
small-upload-chunks-join-into-storage-parts | One diagram shows both chunk boundaries.
old-bundle-builds-the-next-one | A request diagram shows when the saved bundle is used.
new-cell-takes-new-orgs | A saved assignment explains why existing tenants stay put.
prepare-votes-wait-for-commit-votes | A sequence diagram shows the two voting rounds.
snapshot-skips-the-old-log | A log diagram shows the snapshot and remaining entries.
new-node-fills-from-several-owners | A ring diagram shows which owners can send in parallel.
old-holder-erases-the-new-lock | the clip remove-deletes-the-fresh-value shows it, and its marker is on hld/coordination_and_contention/coordination_and_contention.md
each-thumbnail-pays-for-empty-space | A billing table shows the minimum charge.
one-event-crosses-the-day-cut-twice | A midnight timeline shows both dates for one event.
deleted-row-never-makes-the-poll | A hard delete leaves no updated row to poll.
replica-timeout-opens-the-ack-gate | A sequence diagram shows when the reply stops waiting.
new-shard-makes-old-shards-swap-rows | A remainder table shows every move.
data-arrives-before-its-index-entry | A two-hop diagram shows the delayed index entry.
the-fee-stays-after-the-refund | A refund calculation shows the fee left behind.
one-log-feeds-three-views | A projection diagram shows which events feed each view.
suspect-traffic-moves-before-keys-do | A state diagram shows when traffic and ownership move.
one-author-pushes-to-one-reader | A cost table shows which readers to push to.
reply-pulls-its-missing-parent | The read follows the parent link when the post is missing.
late-push-passes-the-purge | A sequence diagram shows the late delivery and follow check.
the-tenth-driver-comes-from-outside | the clip driver-across-the-cell-edge shows it, and its marker is on hld/geospatial_indexing/geospatial_indexing.md
one-child-crosses-two-parents | One map shows the fine cell crossing the coarse boundary.
the-box-continues-across-the-dateline | A split map shows both longitude ranges.
far-apart-entries-seed-two-boxes | A point diagram shows the seeds and final boxes.
same-edge-opens-a-different-backend | A two-leg routing diagram shows where failover happens.
zero-weight-region-takes-the-failover | A fallback rule explains when weight zero takes traffic.
the-body-arrives-before-the-redirect | A sequence diagram shows the body crossing before the reply.
the-file-goes-around-the-worker | A data-path diagram shows which workers carry the bytes.
the-row-stays-until-the-last-file-goes | the clip address-book-goes-last shows it, and its marker is on hld/large_blobs_and_media_pipelines/large_blobs_and_media_pipelines.md
packet-turns-at-the-driver | A stack diagram shows where the packet turns.
green-probes-keep-sending-users | Two check paths show why probe success can mislead.
one-grpc-connection-feeds-two-backends | A routing diagram shows per-connection and per-call balancing.
one-key-splits-when-a-partition-opens | the clip more-lines-split-one-customer shows it, and its marker is on hld/message_queues/message_queues.md
one-partition-feeds-two-share-readers | A dispatch diagram shows separate readers and acknowledgments.
the-reference-rides-the-broker | A data-path diagram shows where the body goes.
live-consumer-blocks-the-deploy | A compatibility matrix shows why the gate fails.
the-order-follows-the-operator | A jurisdiction table shows what changes when storage moves.
sample-now-walk-at-the-safepoint | The excerpt leaves the stack adjustment unclear.
each-hop-spends-the-same-checkout-budget | An availability calculation shows the combined loss.
collapsed-panels-get-one-counter | A routing diagram shows what each panel receives.
one-phone-gets-two-copies | One overlap diagram shows the duplicate delivery.
browse-turns-back-before-payment | A threshold table shows when each class is refused.
only-retries-pay-at-the-gate | A token-bucket diagram shows what spends and refills credit.
offline-members-get-no-packet | A recipient filter explains the reduction in sends.
the-cap-lines-retries-up-again | A plot shows random delays piling up at the cap.
cache-hits-leave-at-two-doors | A flow diagram shows the traffic left at each tier.
every-copy-takes-every-write | A read and write fan-out diagram shows the work per replica.
the-document-splits-or-the-query-splits | Two shard diagrams show the write and query paths.
the-small-key-goes-back-to-kms | A sequence diagram shows the key rewrap.
fast-replay-crushes-the-time-buckets | the clip rebuilt-table-gets-todays-date shows it, and its marker is on hld/stream_processing/stream_processing.md
two-passages-get-woven-together | One merged text example shows the interleaving.
brownout-exposes-the-hidden-client | One sentence explains how the outage reveals old callers.
two-caches-two-phases | Two phase boxes show what each cache skips.
two-reads-rewire-one-list | One sentence explains why an LRU read needs a write lock.
refill-writes-over-a-spent-token | the clip two-bits-one-word-one-lost shows it, and its marker is on java/case_studies/design_rate_limiter_java.md
siblings-run-on-after-the-timeout | the clip one-call-fails-the-others-keep-running shows it, and its marker is on java/case_studies/design_structured_concurrency_aggregator.md
lock-losers-wait-in-line | A state diagram shows the count, queue, and wakeup.
file-bytes-that-never-enter-your-program | Two paths show which copies disappear.
wrong-item-goes-in-quietly | A short code trace shows the bad store and later cast.
old-caller-asks-for-a-method-that-is-gone | The two descriptors show why lookup fails.
build-walk-stops-at-a-name-in-a-file | A reachability graph shows the missing edge.
clock-change-moves-the-job | Two clock lines show the one-hour gap.
regions-change-their-job | A heap diagram shows which regions are emptied.
moved-object-fixed-on-first-read | The page does not support the lookup or write-back steps.
logged-string-becomes-code | Exploit walkthrough.
shell-at-pid-1-eats-the-stop-signal | The termination diagram shows where the signal stops.
one-fetch-brings-the-neighbours | the clip one-fetch-brings-eight shows it, and its marker is on java/performance_and_tuning/performance_and_tuning.md
demand-goes-up-items-come-down | The handshake diagram shows demand and delivery.
one-thread-change-per-operator | A colored pipeline shows where each thread runs.
short-job-passes-the-long-one | Timelines show the three operator rules.
four-holds-let-go-in-turn | A reference table shows the rules without implying fixed collection times.
dead-key-leaves-a-live-value | One before-and-after diagram shows the value still held.
small-wrappers-hold-big-buffers | Two memory curves show the gap.
recorded-today-opened-years-later | A timeline shows how long each risk lasts.
yes-or-no-on-padding-opens-the-text | Decryption attack walkthrough.
new-master-key-rewraps-small-keys | A key diagram shows what rotation changes.
one-more-letter-doubles-the-walk | the clip engine-tries-every-split-before-it-says-no shows it, and its marker is on java/strings_and_text/regex_engine_and_redos.md
pinned-carriers-stall-the-rest | A timeline shows the carrier waits and waves.
sleep-guesses-awaitility-looks-again | Two timelines show the fixed check and the polls.
third-post-waits-for-another-author | A card diagram shows the bypass and return.
double-dot-follows-the-link-target | A directory tree shows both paths.
last-name-takes-the-file-with-it | A link count reaches zero.
ready-food-releases-the-dispatch-request | The page does not tie dispatch to meal readiness.
ttl-runs-out-in-the-write-buffer | One timeline shows expiry before commit.
second-last-hit-picks-the-victim | Two rows of timestamps show both choices.
expired-hold-goes-to-the-next-reader | A state diagram shows the hold transfer.
queue-spares-room-for-warnings | A severity rule and a full queue.
child-logs-lose-the-request-tag | A fork diagram shows where the tag stops.
small-meeting-takes-the-last-big-room | One room grid shows why the large group fails.
short-invite-hides-a-long-clash | One calendar view shows the missed overlap.
duplicate-submits-spend-the-next-sends-budget | The cited text does not establish throttle order.
retraction-replays-around-the-missing-bid | A bid table shows the recalculated winner and price.
the-unsettled-sale-holds-the-next-sale | A resale rule with a settlement date.
a-price-edit-sends-the-order-to-the-back | Before and after queues show the priority change.
the-buy-passes-its-own-sell | A matching rule with a queue diagram.
new-partition-delivers-the-later-event-first | the clip more-lines-split-one-customer shows it, and its marker is on lld/system_design_problems/PubSub.md
same-window-count-hides-two-bursts | One paired timeline shows both bursts and counts.
shared-route-splits-the-fare-by-distance | A fare split by distance.
overshoot-hands-the-turn-away | Two rules give different results for one roll.
alias-takes-a-future-counter-code | One collision and retry.
browser-shortcut-skips-the-click-counter | Two request arrows show the skipped counter.
one-policy-version-pulls-back-its-removals | A log filter and reversal fit a diagram.
orders-must-join-before-the-average | Grouping changes the count.
host-audio-skips-the-mix | A channel diagram shows the split.
silence-enters-and-words-come-out | One sentence explains the input gate.
two-sources-make-a-claim-neither-supports | Two source cards and one claim show the mismatch.
green-shirt-leaves-with-the-screen | A before-and-after frame shows the mask error.
prefill-hands-the-cache-to-decode | A sequence diagram shows the transfer and follow-up.
closed-tabs-stay-in-the-history-map | A reference diagram explains the leak.
bot-answer-slips-out-during-handoff | A state diagram shows where the session check belongs.
same-year-label-joins-different-months | One timeline shows the date mismatch.
finished-images-take-the-gallery-route | A queue diagram shows both exits.
missing-filter-crosses-the-matter-line | Collection access rule.
redaction-marker-comes-back-in-replies | One training reply and one model reply show the copied marker.
extra-field-looks-like-an-outage | A sequence diagram shows rejection and fallback.
reviewed-template-takes-the-request | Template selection rule.
a-share-stops-at-one-page | Access rule.
missed-timers-merge-into-one-digest | One sentence explains how missed firings combine.
the-answer-sends-questions-back | A diagram shows the relevance check.
meaning-falls-off-at-the-pivot | Three text cards show where cues disappear.
one-opt-out-stops-three-tools | A diagram shows which tools share the list.
recall-follows-the-seed-links | A lineage diagram shows which records to recall.
wrong-runtime-hides-the-bug | Two test results show the runtime mismatch.
answer-card-gets-lost-in-the-middle | A chart shows the position effect.
fact-edit-loses-its-sideways-push | A projection diagram shows which component is removed.
the-edit-trains-before-it-gets-a-score | A flow diagram shows the copy, test, and reward.
ticket-outcome-joins-the-chat | Join a ticket outcome to its chat.
failed-call-and-retry-become-a-pair | Two trace entries show the training pair.
only-the-live-answer-reaches-the-user | A routing diagram shows which reply reaches the user.
cache-hits-move-the-median | the clip rare-miss-decides-the-p99 shows it, and its marker is on llm/deployment_and_mlops/deployment_and_mlops.md
a-real-word-hides-the-damage | Two identical visible sentences show the ambiguity.
each-prefix-sends-a-training-signal | A diagram shows the prefix checks and shared encoder.
more-clusters-trade-one-scan-for-another | A table shows both scan costs.
disagreements-become-rubric-examples | A workflow diagram shows how disputes become examples.
citation-check-moves-in-front-of-the-user | A diagram shows where the check sits.
matched-words-split-into-runs | Two tile rows show the same matches in different runs.
each-cell-stores-the-offset | Two arrows show how the same offset uses different centers.
long-arrow-wins-until-it-shrinks | A projection diagram shows the rank flip.
eight-workers-read-one-copy | A memory map shows the shared pages.
new-token-starts-at-the-pieces | A diagram shows the starting point.
packed-examples-share-a-row-but-cannot-look-across | An attention mask diagram shows the boundaries.
a-learned-stop-passes-the-server | Stop ID rule.
column-length-takes-its-own-path | A diagram shows the split and recombination.
one-scale-unpacks-the-next | Two linked boxes show the unpacking order.
same-bits-get-a-shardable-container | Storage type rule.
four-query-heads-share-two-cached-vectors | A diagram shows which heads share each pair.
query-heads-pool-their-block-picks | A diagram shows pooled picks and the shared fetch.
tomorrows-token-reaches-todays-answer | A mask diagram shows the target leak.
keys-match-and-values-travel | the clip each-output-word-reads-its-own-mix shows it, and its marker is on llm/foundations_and_architecture/foundations_and_architecture.md
normalization-moves-off-the-skip-path | A residual diagram shows both gradient routes.
connections-follow-the-shuffled-tokens | Two diagrams show which connections follow the swap.
the-same-distant-match-passes-one-head | A score table shows the rank flip.
keys-and-values-join-before-queries | Two matrix diagrams show which product comes first.
norm-clipping-keeps-the-gradient-heading | Two arrows show the final directions.
the-completion-with-no-verdict-stays-unpaired | An ID join shows the unmatched completion.
missing-verdict-splits-the-response-path | Two delivery rules for one timeout.
only-stack-dependent-tokens-take-the-long-path | A diagram shows the cached and live checks.
the-verdict-slot-moves-behind-the-evidence | One sentence explains the early commitment.
similar-length-prompts-share-a-batch | A batch diagram shows the padding saved.
amendments-get-a-live-cache | A cache diagram shows the fixed and replaceable slots.
surprise-pulls-the-middle-to-the-front | A sorted table shows the shortlist.
the-lowest-of-the-top-stays | Threshold and discard rule.
one-word-closes-the-repeat | Aligned phrases show which candidate extends the run.
the-prompt-lends-its-next-tokens | A marked prompt shows the match and draft span.
two-engines-write-one-kv-block | A shared-slot timeline shows the overwrite.
matching-slots-merge-different-tokens | Two rows show the token mismatch.
zeros-stay-pack-or-disappear | Three layouts show what each kernel reads.
the-last-cache-only-takes-the-prefix | A cache flow diagram shows where fresh inference runs.
the-short-prefix-never-enters-the-cache | the clip big-block-size-loses-the-shared-prefix shows it, and its marker is on llm/llm_caching/llm_caching.md
direct-calls-hit-the-network-gate | A network diagram shows the blocked route.
the-run-record-rebuilds-the-lost-model | A lineage diagram shows the inputs to the rebuild.
discarded-answers-still-send-a-bill | Sum of charges.
each-exchange-wraps-the-last-actor | A nested token diagram shows the actor chain.
the-trace-branch-skips-the-scrubber | A fork diagram shows which copy stays raw.
the-delete-stops-at-the-weights | One sentence explains why the deployed model can retain the detail.
one-noise-draw-enters-the-batch-sum | A formula shows where noise enters and how the mean scales it.
flaky-cases-hide-a-stable-drop | A score breakdown shows the masked drop.
larger-model-sends-fewer-bytes | A bar chart shows stored and active weights.
the-race-reverses-at-the-first-token | Two benchmark comparisons show the lead change.
the-tool-asks-its-caller-for-a-model-call | A sequence diagram shows the nested call.
the-iframe-asks-the-host-to-act | A diagram shows the host-mediated access rule.
the-secret-takes-the-browser-route | A sequence diagram shows which path carries the secret.
startup-log-blocks-the-message-reader | A sample stream shows the invalid first line.
tokens-blend-before-the-experts | A weighted routing diagram shows the blends.
experts-pull-their-own-tokens | A selection grid shows who gets picked twice or skipped.
minority-evidence-changes-the-vote | The reversal is illustrative. A round diagram shows the rule.
two-tasks-share-one-conversation | A sequence diagram shows the shared conversation state.
two-receipts-rejoin-at-the-checkout | An evidence diagram shows how the receipts match.
failed-work-never-reaches-settlement | A sequence diagram shows where failed work stops.
missing-import-stops-the-file-at-the-door | One unresolved import shows the validation failure.
one-specialist-comes-back-empty | Checkpoint contents show whose state is missing.
two-ballots-lead-back-to-one-owner | Count one vote per verified owner.
the-stricter-vote-fills-the-fallback | A table shows the threshold outcomes.
one-bad-reply-sinks-the-merge | A diagram shows where validation and saves protect results.
short-utterances-share-one-window | A window diagram shows the padding saved.
thumbnail-joins-the-tile-layout | A still image shows how the thumbnail aligns the tiles.
quiet-block-gets-its-own-scale | the clip one-outlier-coarsens-every-step shows it, and its marker is on llm/optimization_and_quantization/gpu_architecture_and_roofline.md
keys-and-values-cut-in-different-directions | Two grids show the grouping axes.
one-ruler-keeps-both-the-outlier-and-the-crowd | Three rulers show where the values round.
a-timer-leaves-another-timer-behind | The quoted passage leaves the successor chain and depth limit unsupported.
a-new-message-stops-the-old-reply | Snapshot check at send time.
prediction-heads-share-a-start-or-pass-state | A diagram shows parallel heads and chained state.
low-score-pages-return-as-training-text | A routing diagram shows which pages get rewritten.
reference-loss-cancels-before-sampling | Subtraction changes which domain gets more draws.
retrieval-takes-the-answers-last-slots | A capacity bar shows the answer reserve.
old-trace-follows-the-version-it-used | Two pointers show the live alias and saved version.
some-training-packets-lose-the-source | Two training packets show the source removal.
each-candidate-gets-a-copy-of-the-query | A diagram shows cached vectors and fresh pairs.
the-whole-code-goes-in-beside-its-pieces | A postings diagram shows the exact match.
different-loop-depths-share-one-core-pass | A batch diagram shows why shared weights let depths mix.
edited-thinking-stops-the-tool-loop | Signature validation rule.
empty-thinking-block-opens-the-short-path | A branch diagram shows which request enters thinking.
the-breaker-sees-what-the-input-check-missed | A diagram shows the two checks.
original-seeds-feed-every-round | A tree shows which seeds feed each round.
web-persona-brings-in-nonwriters | A relationship diagram shows where the roles come from.
rare-token-row-misses-training | A row with few updates explains the training gap.
fewer-positions-score-more-candidates | A table shows how the two grid sizes change.
gradients-cross-between-model-copies | A topology diagram shows which links carry each transfer.
four-patches-fold-into-one-address | A reshape diagram shows the four slots under one address.
one-new-pair-changes-the-old-lineups | A score grid shows which old scores share the new denominator.
action-features-cross-but-gradients-stop | A diagram shows the forward path and blocked gradient.
video-frames-get-actions-between-them | A filmstrip shows which frame pairs supply each inferred action.
output-cap-bends-at-the-context-wall | A capacity bar shows rejection and the clamped cap.
combobox-virtual-focus | A still shows the caret and option highlight.
checkout-return-and-webhook | The sequence diagram shows both paths.
suspense-widgets-arrive-separately | The flush schedule shows both waits.
editor-edits-cross-in-flight | the clip letters-with-names shows it, and its marker is on react/case_studies/design_a_realtime_collaborative_editor.md
editor-reconnect-swaps-diffs | The handshake diagram shows both exchanges.
the-save-returns-on-the-urgent-lane | A stack diagram shows where transition marking ends.
one-store-two-reads-one-frame | the clip odd-number-means-look-again shows it, and its marker is on react/concurrent_rendering_and_transitions/concurrent_rendering_and_transitions.md
the-hidden-tab-keeps-its-draft | A timeline shows when polling stops and restarts.
context-wakes-the-child-through-memo | A subscription diagram shows the path around `memo`.
the-drawer-reuses-the-chart | One sentence explains why the child skips rendering.
the-theme-changes-the-toast-keeps-its-socket | One sentence explains which change should reconnect.
deleting-the-tree-reverses-cleanup-order | Two ordered lists show the cleanup paths.
a-lane-mark-goes-up-before-work-comes-down | A marked tree shows both passes.
one-keystroke-visits-forty-fields | A diagram shows the render fan-out.
focus-jumps-from-submit-to-summary-to-field | A diagram shows the focus path.
back-moves-the-step-and-keeps-the-answers | One sentence explains where the step and answers live.
the-timer-keeps-sending-the-first-answer | One sentence explains the captured count.
one-photo-url-opens-two-ways | Two stills show the two route results.
hover-sends-queries-before-the-click | A sequence diagram shows the extra queries.
moving-files-leaves-the-imports-attached | An import graph shows what the folder move preserves.
the-client-build-follows-imports | An import graph shows what ships.
two-routers-write-one-click-twice | A history stack shows why Back takes two presses.
the-scroll-reaches-the-old-last-row | A timeline shows which row exists when scroll runs.
the-index-builds-again-and-goes-in-the-bin | One sentence explains the repeated call.
find-stops-at-the-rendered-rows | One sentence explains what Browser Find can see.
the-child-download-waits-for-the-parent | A waterfall chart shows the request waits.
the-portal-click-looks-outside | A diagram shows the two ancestry paths.
the-dialog-returns-focus-to-its-opener | A diagram shows the focus loop and return.
one-mismatch-replaces-the-list | A still shows the boundary React replaces.
the-next-link-opens-the-rest-of-the-feed | A link diagram shows the crawler path.
server-output-fills-a-client-slot | A diagram shows which output and code cross the wire.
one-form-two-return-paths | Two paths show the patch and the page load.
the-captured-row-makes-a-round-trip | A sequence diagram shows the data crossing twice.
the-cache-keeps-data-after-it-goes-stale | A timeline shows when each clock starts and expires.
six-views-follow-one-entity | A graph shows the shared record and its readers.
a-saved-copy-returns-after-a-failed-like | A sequence diagram shows the stale reply and rollback.
the-rule-misses-the-head | A stream diagram shows which chunk can carry the link.
the-merge-drops-the-default-colour | A rule list shows which class wins.
the-fallback-breaks-the-next-boundary | A boundary diagram shows where each error stops.
retry-hits-the-same-rejected-entry | One sentence explains why reset hits the same error.
the-client-takes-over-the-stuck-widget | A sequence diagram shows the timed handoff.
click-only-skips-the-menu | An event list shows the missing `pointerdown`.
the-response-arrives-after-the-test | A timeline shows the assertion running too early.
the-hook-stub-hides-the-second-post | A diagram shows which stub lets the retry run.
table-mode-bypasses-the-projection | A branch diagram shows the skipped projection.
the-map-escapes-before-the-cache | A reference diagram shows the path for a later write.
the-class-stops-at-the-wire | A table shows which objects pass each check.
the-running-sort-skips-an-order | One sentence explains which queued sort wins.
the-overlay-catches-the-second-tap | A layer diagram shows where the tap lands.
half-goes-to-inject-half-goes-to-a-thief | A queue diagram shows both batch routes.
the-worker-hands-off-its-queue | A timeline shows which work moves and which waits.
each-audit-bridges-one-version-gap | A version graph shows the missing link.
freed-buffer-returns-to-its-first-arena | An allocation diagram shows the return path.
a-large-free-reroutes-later-buffers | The first free can also raise the threshold.
the-lower-bound-runs-out-first | One buffer diagram shows the unchecked write.
an-equal-parse-stops-the-edit | One equality check explains reuse.
the-ready-instance-takes-the-request | A diagram shows which instance holds the permit.
missing-wheel-sends-install-to-the-compiler | A platform table shows the source fallback.
stack-grows-out-of-ram | Two memory layouts show where the overflow lands.
only-the-leaf-takes-a-reference-count | A tree diagram shows where the reference count changes.
one-paused-partition-keeps-the-poll-loop-moving | A two-lane diagram shows the pause and replay.
receipts-bridge-a-gap-in-the-log | The offset strip shows which receipt lets the cursor advance.
rust-handle-goes-to-the-wrong-allocator | A diagram shows the mismatched allocation and free.
one-sender-keeps-shutdown-waiting | The receiver waits for the last sender to drop.
only-the-slow-reader-skips | The reader positions and overwritten slots fit one diagram.
one-call-takes-the-capture | A capture table shows which call consumes the closure.
the-first-failed-item-stays-for-the-next-reader | Two remainder strings show the difference.
a-hit-sends-the-new-key-to-the-heap-and-back | A hit-or-miss diagram shows when allocation happens.
the-empty-vector-keeps-the-burst-buffer | Clearing the vector leaves its capacity in place.
the-compiler-replays-an-old-schema-answer | A build diagram shows where the stale check passes.
rollback-goes-ahead-of-the-next-borrower | A connection sequence diagram shows rollback before reuse.
three-column-arrays-pass-the-bind-limit | A table shows the field layout and bind count.
the-lock-lets-only-higher-interrupts-through | A priority table shows what can preempt the lock holder.
the-wildcard-sends-bank-transfers-to-card-charging | A match table shows the missing arm.
the-snapshot-moves-out-of-the-queue-slot | Two slot layouts show the space saved.
the-response-and-the-error-chain-part-at-the-handler | A diagram shows where the error and response go.
the-guard-unlocks-and-leaves-a-warning | The next lock call gets the guard with a warning.
the-second-panic-stops-cleanup | One sentence explains why unwinding stops.
the-callback-route-closes-before-the-box-is-freed | The excerpt leaves in-flight callback draining unverified.
the-next-hop-gets-only-the-time-left | A time bar shows the subtraction and cutoff.
the-first-token-blocks-the-second-call | A lifetime diagram shows which borrow blocks the call.
the-short-borrow-cannot-enter-the-static-slot | A lifetime diagram shows the dangling reference.
the-token-tail-stops-at-the-depth-limit | An expansion tree shows the depth limit.
the-lockfile-skips-the-msrv-choice | A decision diagram shows when the resolver runs.
the-public-path-skips-the-private-module | Visibility rule.
the-host-feature-crosses-into-firmware | A dependency graph shows where the features combine.
spawn-splits-the-trace-before-sampling | A trace tree shows what each sampler decision sees.
the-push-waits-for-the-length-read | A short timeline shows reservation, read, and activation.
the-staged-writes-leave-an-empty-slot | A diagram shows the field replacement and cleanup.
the-dot-product-checks-length-at-the-door | Two code paths show where the length check runs.
the-fifth-item-moves-the-inline-array-out | Two layouts show the inline spill.
the-stack-walk-loses-the-caller | A stack diagram shows the broken link.
the-optimizer-empties-the-timed-loop | Compiled loop listings show the missing work.
the-buffer-replays-and-loses-the-error | A flow diagram shows where the specific error is lost.
an-escape-breaks-the-borrowed-slice | Two byte layouts show when decoding needs a copy.
the-array-hits-the-stack-before-the-heap | One sentence explains why the temporary overflows the stack.
a-weak-link-lets-the-value-drop | A reference diagram shows when the value and allocation can go.
the-failing-sequence-loses-its-extra-steps | The page gives the final failure only.
the-test-clock-jumps-when-work-stops | A timeline shows both clocks and the retry times.
small-shells-feed-one-body | A compilation diagram shows the shared body.
known-vtable-loses-the-detour | Two call diagrams show the direct and indirect paths.
upcast-swaps-the-vtable-arrow | Two pointer layouts show what changes.
backend-call-returns-a-second-dispatch-table | A call diagram shows both dispatch tables.
the-two-models-remove-different-borrows | A table shows which write each model rejects.
unwinding-reaches-slots-the-writer-never-filled | A vector diagram at the panic shows the unwritten slots.
streamed-chunks-pass-the-extractor-limit | A flow diagram shows which path enforces the limit.
the-offset-comes-back-before-the-bytes-go-in | A sequence diagram shows the host and guest calls.
equal-fuel-stops-at-equal-work | A timeline shows the two stop rules.
tasks-leave-before-the-draw | One diagram shows what both arms miss
saved-time-changes-the-task-mix | A table shows the output and value gap
the-room-cannot-follow-the-packet | Two sample notes show what survives
one-contract-two-clocks | A timeline shows which comes first
later-savings-arrive-smaller | A discounted sum
one-objection-reroutes-the-plan | A diagram shows the approval dependency
one-launch-splits-at-two-deadlines | A calendar shows both work lanes
two-rooms-find-the-same-gap | Two notes and a rubric show the decision
one-thread-blocks-another-feature | A dependency timeline shows the slip
status-updates-pass-the-repair-queue | A timeline shows both clocks
the-runbook-ships-and-reviews-stall-again | The dates show the recurring delay
both-platforms-bill-until-cutover | A cost timeline shows the overlap
one-migration-holds-the-packet | One open requirement holds the packet
the-rejected-plan-gets-built-again | One sentence explains the repeat work
the-ask-moves-ahead-of-the-cutoff | One sentence explains why to lead with the ask
the-objection-sets-the-test-bar | A chart shows the threshold and result
the-approval-screen-leaves-out-the-warning | Two screens show the missing warning
one-filing-races-two-deadlines | A timeline shows all three deadlines
one-sign-off-five-work-queues | A diagram shows approval and local scheduling
the-question-hands-over-the-answer | Two sample questions show who supplies the answer
the-recovery-plan-has-two-owners | An ownership chart shows the gap
team-boundaries-become-api-boundaries | Two architecture diagrams show the change
the-setback-reaches-the-sponsor | One sentence explains the shared cost
offers-cross-only-where-the-ranges-meet | Two ranges show the overlap or gap
the-prevented-incident-leaves-an-empty-slot | Two packet entries show what gets lost
the-link-carries-bytes-the-file-never-gets | A bar shows capacity, traffic, and payload
the-page-outlives-the-ticket | One sentence explains the stale owner entry
one-person-catches-the-interrupts | A routing diagram shows who takes the calls
the-borrowed-badge-stops-peer-warnings | One sentence explains why peers stop reporting
the-second-probe-runs-off-the-script | A diagram shows where the script runs out
the-next-retro-starts-with-last-times-card | An action log shows what carries forward
one-email-crosses-before-the-other-seven | An architecture diagram shows the working path
past-broker-choices-route-the-next-request | A decision tree shows the default and exceptions
two-options-miss-the-write-queue | A diagram maps both fixes to reads
the-recap-books-work-nobody-approved | Two recaps show the false commitment and missing decision
proxy-comes-after-post-construct | The lifecycle diagram shows when the proxy appears.
every-instance-drops-its-own-copy | A timeline shows the missed notice and cache expiry.
deleted-listener-strands-its-rows | A stored row points to code that is gone.
early-bean-misses-the-wrapper | The startup diagram can show the skipped step.
bad-item-found-one-at-a-time | The page gives two different recovery methods.
tied-sort-key-drops-the-rest | One picture shows the skipped rows.
default-checks-before-the-other-bean-exists | Two registration orders fit in a diagram.
cached-list-outlives-the-sleep | the clip keep-serving-until-the-news-arrives shows it, and its marker is on spring/spring_boot_containers_and_kubernetes/spring_boot_containers_and_kubernetes.md
cache-keeps-the-rolled-back-row | The page omits the advice order.
refresh-changes-the-map-not-the-field | A still shows the stale field and the replacement bean.
worker-looks-before-the-commit | A sequence diagram shows the read before commit.
sql-goes-around-the-session | One sentence explains why SQL needs a flush first.
child-breaks-every-batch | A still shows where each batch ends.
merge-writes-blanks-over-the-row | A field map shows which values are lost.
free-lock-lets-the-late-pod-run-again | The stated skew cannot explain the late run.
restart-wipes-the-half-filled-group | A before-and-after view shows what survives.
failed-tries-leave-their-rows | A diagram shows which writes Kafka can roll back.
killed-pod-leaves-the-row-stuck | The publication lifecycle can show the timeout.
refused-caller-after-the-commit | A sequence diagram shows commit before denial.
second-dispatch-turns-503-into-403 | A flow diagram shows the second dispatch.
planted-session-id-gets-logged-in | A before-and-after view shows the session ID change.
preflight-stops-before-the-cors-rules | The filter order fits in a diagram.
stolen-token-fails-without-the-key | The proof check is an access rule.
test-transaction-hides-the-commit | A transaction diagram shows why the test passes.
one-failure-three-propagations | The examples change which step fails.
alert-is-dropped-on-the-wrong-server | A routing diagram shows where the alert stops.
second-request-lands-on-a-stranger | One diagram shows which server holds the session.
bad-input-is-accepted-then-logged | A sequence diagram shows validation after the caller returns.
worker-schedules-the-next-task-before-the-tick | One timeline shows who schedules the task and when
a-skipped-branch-stops-the-join | Trigger rule table
signoff-takes-a-second-path-to-the-run | Boolean gate diagram
four-slots-hold-twenty-operator-instances | Slot layout and count
three-delete-files-feed-one-bitmap | File and bitmap read paths fit in a diagram
one-filter-splits-across-two-specs | Partition pruning diagram
reducers-pull-slices-from-every-map-file | Indexed slices fit in a static diagram
the-backend-replies-around-the-load-balancer | Request and reply route diagram
netkit-skips-the-host-backlog | Packet path with one fewer queue
a-delete-key-finds-its-file-and-row | Key lookup and bitmap update diagram
one-write-enters-through-both-paths | One timeline shows the overlap and duplicate
the-end-marker-waits-for-the-missing-row | Count gate and sort order fit in a sequence diagram
an-empty-outbox-still-sends-an-event | One log strip shows why the empty table still sends an event
retry-loops-behind-the-router | Filter paths fit in a sequence diagram
panic-reopens-the-unhealthy-paths | Health threshold rule
new-process-takes-the-listening-socket | Socket handoff and drain fit in a sequence diagram
the-picker-sends-back-a-pod-address | Subset rule and routing call
shed-or-queue-at-saturation | Queue policy comparison
standby-sends-the-client-back-to-the-balancer | Redirect loop fits in a route diagram
new-pools-arrive-before-old-sockets-close | Two overlapping pools fit on one timeline
snapshot-brings-back-the-old-database-password | Password mismatch after restore fits in one sentence
forced-revoke-erases-the-lease-and-leaves-the-role | Cleanup paths fit in a sequence diagram
one-token-releases-one-parked-response | Single-use access rule
rekey-changes-the-shares-rotate-changes-the-write-key | Two key operations fit in a table
pod-deletion-stops-only-its-own-token | Token validity rule
one-unsupported-op-sends-the-tensor-back | Device path diagram
the-gateways-scope-opens-another-api | Scope and audience rule
the-warm-worker-can-lose | Two cost estimates decide the route
the-idle-session-leaves-a-hole | Two batch layouts show the difference
unequal-inputs-join-and-split-by-offset | One buffer diagram shows both offsets
the-handle-travels-the-tensor-stays | Handle and tensor paths fit in a diagram
the-next-model-builds-its-own-batch | Batch regrouping diagram
the-copy-survives-but-the-reference-fails | Reference validity rule
the-middle-task-passes-only-the-reference | Reference and data route diagram
small-results-fill-the-driver | Size cutoff and spill paths fit in a diagram
one-free-cpu-admits-many-actors | Start and run use different resource counts
workers-exit-before-the-gcs-returns | Recovery deadline fits on one timeline
the-timer-outlives-the-worker | Timer ownership and wakeup fit in a sequence diagram
cancel-rides-the-heartbeat-reply | One sentence explains when cancellation arrives
the-activity-comes-back-in-the-reply | Two dispatch paths fit in a sequence diagram
the-sticky-task-falls-back-with-the-full-log | Timeout and replay fit on one timeline
the-buffer-moves-to-a-fresh-run | State handoff diagram
reset-and-pin-at-the-same-event | Two history strips show the reset and version change
old-pollers-block-the-next-build | Registry cap and quiet period
wake-reaches-a-session-before-it-can-switch | Version refresh and handoff fit in a sequence diagram
build-keys-reach-the-scan-before-the-files-leave | Runtime filter and file pruning fit in a diagram
the-replacement-reads-the-saved-exchange | Saved pages and task retry fit in a sequence diagram
the-loop-drops-the-final-count | One sentence explains which reader gets the final value.
progress-callbacks-become-one-stream-result | A flow diagram shows the buffer and final yield.
the-oldest-snapshot-misses-the-middle-client | A three-release timeline shows the missed break.
the-server-sends-the-status-the-client-can-read | A routing diagram shows both fallbacks.
separate-removals-count-shared-work-twice | Overlapping savings fit in one diagram.
two-type-copies-force-a-structural-walk | A type diagram shows where the checker takes the longer path.
the-declaration-drops-the-empty-result | Two paths show what the declaration loses and what runtime returns.
rename-splits-the-shorthand-token | One before-and-after code line shows both roles.
omit-loses-fields-before-it-removes-the-key | A key table shows what each form keeps.
the-map-points-outside-the-tarball | A package diagram shows the missing target.
one-package-loads-two-pool-classes | A two-branch load diagram shows the class split and failed handoff.
a-deep-await-stops-require | A dependency diagram shows where `require()` stops and `import()` waits.
the-tag-sends-errors-down-one-branch | A branch diagram shows which errors reach the caller.
a-fast-reject-sends-the-input-back-for-details | A flow diagram shows the second pass.
an-extra-field-gets-through-via-a-binding | Two calls show when the extra-field check runs.
route-parameters-become-handler-fields | A marked-up route shows where both field names come from.
one-emoji-hits-two-length-counters | One code point versus two UTF-16 units.
the-missing-error-fails-the-test | One sentence explains the unused-directive error.
declarations-bypass-the-check-but-still-shape-calls | A flow diagram shows the skipped check and the type lookup.
the-unchanged-declaration-stops-the-rebuild | A dependency diagram shows where the rebuild stops.
two-overloads-fall-out-before-publish | Two emitted signatures fit in a side-by-side comparison.
spaces-keep-the-error-pin-in-place | Aligned source rows show the offset shift.
the-emitter-retargets-the-import | The two import graphs show the suffix change.
the-test-loader-builds-what-production-cannot-strip | Side-by-side loader paths show why the tests pass.
the-error-arrives-empty | One serialization rule explains the empty payload.
the-import-brings-the-excluded-file-back | A dependency diagram shows how the file enters.
one-child-alias-replaces-the-map | One before-and-after config shows the map replacement.
four-apps-check-the-same-source | A fan-out diagram shows which checker owns each check.
the-builder-needs-both-steps | A type diagram shows which direction exposes the missing step.
the-refund-needs-a-unit-conversion | A unit conversion and its effect on the amount.
branches-bring-their-types-back-together | The flow graph shows which types reach the join.
the-new-case-reaches-every-empty-default | One switch shows why the new case reaches `never`.
two-sampling-gates-cut-one-trace | one-threshold-follows-the-trace fits only in its first run: there each service compares its own number and the collector raises the cut, but the page obeys the sampled flag and passes browser traces through, no marker
the-second-tick-passes-the-waiting-promise | each-microtask-refills-the-drain is about browser clicks and frames, it has no nextTick queue and no order of tick and promise, no marker
one-select-removes-four-wait-entries | first-to-start-cancels-the-other is about tied requests on two servers with a 40 ms message, no marker
old-objects-keep-coming-back-to-mark | live-heap-squeezes-out-allocation-room shows the same blocks read again, but its cause is a growing heap at the memory limit and an OOM kill; the page compares with G1, no marker
first-call-builds-the-link | first-call-asks-for-the-way is about printf, a stub and libc, words of the C linker, no marker
all-hold-one-and-want-one-more | five-forks-nobody-eats shows a ring of forks fixed by lock order; the page has one empty pool, fixed by one connection for each request, no marker
listener-gone-before-the-first-event | value-dies-on-the-next-line is about a Python cache, a KeyError and reference counts; Java frees at a later collection, no marker
edge-follows-the-field-you-read | flag-overtakes-the-data is about GPU cores and a fence, it does not show which field must be volatile, no marker
pipeline-pulls-one-item-at-a-time | volcano-one-row-per-call is about a database join and LIMIT, no marker
the-seat-lock-gets-its-timer-at-once | bookmark-saved-with-the-chunk is about batch rows counted twice, it has no lock and no expiry, no marker
priority-orders-the-handoff | second-relay-overtakes-the-first is about outbox rows and a topic, it has no priority, no marker
cancel-lands-after-the-worker-check | remove-deletes-the-fresh-value is about a TTL cache entry, no marker
second-block-reads-the-first-blocks-cache | a-deep-token-borrows-a-shallower-cache-entry is about a looped model where a token leaves early; the page has two blocks that share a cache by design, no marker
live-region-loses-announcement | signal-comes-before-the-wait is about Java notifyAll and a flag, no marker
old-shell-loads-new-remote | page-load-splits-across-two-versions is about a 5% router fixed by a cookie; the page has an old tab and a URL with a content hash, no marker
chat-burst-waits-for-one-frame | ten-asks-share-one-trip is about DataLoader and database trips, no marker
ben-inherits-adas-checkbox | survivors-move-down-and-ids-point-elsewhere is about FAISS rows and vectors, no marker
the-theme-choice-stops-the-parser | the-tooltip-moves-before-the-frame-leaves shows useLayoutEffect as the fix, and the page says that it does not help with the theme flash, no marker
cancelled-waiter-leaves-the-compression-slot-held | cancelled-request-still-runs is about an HTTP/2 attack and a count of cancels, it does not show who holds the permit, no marker
one-crate-turns-off-another-crates-method | a dependency graph shows where the features combine
legal-finds-the-same-gap-before-or-after-build | the-old-date-collects-commitments is about news of a late launch that is held back, it has no review and no redesign, no marker
two-voices-keep-the-rest-off-the-table | scores-arrive-before-the-first-voice is about interview scores for a candidate; the page is about a design review, no marker
each-conflict-sends-another-email | replay-sends-the-email-twice is about a durable function that replays after a wait; the page has a client that retries on 409, no marker
new-producer-old-consumer-cannot-read | readers-first-or-writers-first shows a missing field fixed by rollout order; the page has a changed enum text fixed by a Jackson flag, no marker
body-can-be-read-only-once | middleware-reads-the-body-and-the-handler-waits shows an ASGI channel where the handler hangs; in Spring the controller fails at once, no marker
every-query-checks-every-entity | every-check-rereads-all is about tokens in agentic RAG, no marker
later-bid-is-written-first | second-relay-overtakes-the-first is about outbox rows and two relay workers; the page has one socket and a thread pool, no marker
instruction-rewrites-itself-then-goes-back | the clip instruction-rewrites-itself-for-the-type-it-sees shows it, marker already on python/performance_and_profiling/the_modern_cpython_runtime.md and performance_and_profiling.md
