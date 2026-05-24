window.INGESTION_DEMO = {
  sources: [
    {
      id: 'api-orders',
      name: 'API Orders Feed',
      type: 'HTTP JSON API',
      desc: 'Incoming order events from a transactional service endpoint.',
      records: 12480,
      valid: 12306,
      failed: 174,
      latency: '46s',
      incidents: 1,
      raw: [
        { event_id: 'evt_100842', event_time: '2026-05-24T08:12:41+07:00', customer_id: 'C-01842', order_id: 'O-728194', amount: 425000, currency: 'IDR', status: 'paid' },
        { event_id: 'evt_100843', event_time: '2026-05-24T08:12:44+07:00', customer_id: 'C-01023', order_id: 'O-728195', amount: 0, currency: 'IDR', status: 'paid' },
        { event_id: 'evt_100844', event_time: '2026-05-24T08:13:02+07:00', customer_id: 'C-03111', order_id: 'O-728196', amount: 129000, currency: 'IDR', status: 'pending' },
        { event_id: 'evt_100845', event_time: '2026-05-24T08:13:07+07:00', customer_id: '', order_id: 'O-728197', amount: 98000, currency: 'IDR', status: 'paid' }
      ],
      staged: [
        { batch_id: 'api_20260524_0812', row_no: 1, customer_key: 'C-01842', order_key: 'O-728194', gross_amount_idr: 425000, payment_status: 'PAID', validation_status: 'PASS' },
        { batch_id: 'api_20260524_0812', row_no: 2, customer_key: 'C-01023', order_key: 'O-728195', gross_amount_idr: 0, payment_status: 'PAID', validation_status: 'FAIL_AMOUNT' },
        { batch_id: 'api_20260524_0812', row_no: 3, customer_key: 'C-03111', order_key: 'O-728196', gross_amount_idr: 129000, payment_status: 'PENDING', validation_status: 'PASS' },
        { batch_id: 'api_20260524_0812', row_no: 4, customer_key: null, order_key: 'O-728197', gross_amount_idr: 98000, payment_status: 'PAID', validation_status: 'FAIL_CUSTOMER' }
      ],
      curated: [
        { order_key: 'O-728194', customer_key: 'C-01842', order_date: '2026-05-24', net_amount_idr: 425000, payment_status: 'PAID', loaded_to: 'fact_orders' },
        { order_key: 'O-728196', customer_key: 'C-03111', order_date: '2026-05-24', net_amount_idr: 129000, payment_status: 'PENDING', loaded_to: 'fact_orders' }
      ]
    },
    {
      id: 'ftp-transactions',
      name: 'FTP Transaction File',
      type: 'CSV File Drop',
      desc: 'Daily transaction file delivered by partner system through FTP.',
      records: 8200,
      valid: 8171,
      failed: 29,
      latency: '1m 18s',
      incidents: 0,
      raw: [
        { file_name: 'partner_txn_20260524.csv', line_no: 1, trx_id: 'TRX-88120', account_id: 'A-7721', amount: 720000, channel: 'partner_app', trx_date: '2026-05-24' },
        { file_name: 'partner_txn_20260524.csv', line_no: 2, trx_id: 'TRX-88121', account_id: 'A-7722', amount: 615000, channel: 'partner_app', trx_date: '2026-05-24' },
        { file_name: 'partner_txn_20260524.csv', line_no: 3, trx_id: 'TRX-88121', account_id: 'A-7722', amount: 615000, channel: 'partner_app', trx_date: '2026-05-24' },
        { file_name: 'partner_txn_20260524.csv', line_no: 4, trx_id: 'TRX-88123', account_id: 'A-7724', amount: 0, channel: 'partner_app', trx_date: '2026-05-24' }
      ],
      staged: [
        { batch_id: 'ftp_20260524_daily', row_no: 1, transaction_key: 'TRX-88120', account_key: 'A-7721', amount_idr: 720000, duplicate_flag: false, validation_status: 'PASS' },
        { batch_id: 'ftp_20260524_daily', row_no: 2, transaction_key: 'TRX-88121', account_key: 'A-7722', amount_idr: 615000, duplicate_flag: false, validation_status: 'PASS' },
        { batch_id: 'ftp_20260524_daily', row_no: 3, transaction_key: 'TRX-88121', account_key: 'A-7722', amount_idr: 615000, duplicate_flag: true, validation_status: 'FAIL_DUPLICATE' },
        { batch_id: 'ftp_20260524_daily', row_no: 4, transaction_key: 'TRX-88123', account_key: 'A-7724', amount_idr: 0, duplicate_flag: false, validation_status: 'FAIL_AMOUNT' }
      ],
      curated: [
        { transaction_key: 'TRX-88120', account_key: 'A-7721', trx_date: '2026-05-24', amount_idr: 720000, loaded_to: 'fact_partner_transactions' },
        { transaction_key: 'TRX-88121', account_key: 'A-7722', trx_date: '2026-05-24', amount_idr: 615000, loaded_to: 'fact_partner_transactions' }
      ]
    },
    {
      id: 'db-cdc',
      name: 'Database CDC Stream',
      type: 'Debezium Change Events',
      desc: 'Database change events captured from operational tables.',
      records: 32640,
      valid: 32640,
      failed: 0,
      latency: '19s',
      incidents: 0,
      raw: [
        { lsn: '16/B374D848', op: 'c', table: 'customers', customer_id: 'C-04001', email: 'andi@example.com', updated_at: '2026-05-24T08:10:01+07:00' },
        { lsn: '16/B374D911', op: 'u', table: 'customers', customer_id: 'C-04002', email: 'sari@example.com', updated_at: '2026-05-24T08:11:25+07:00' },
        { lsn: '16/B374DA02', op: 'c', table: 'accounts', customer_id: 'C-04001', account_id: 'A-9021', updated_at: '2026-05-24T08:11:51+07:00' },
        { lsn: '16/B374DB20', op: 'u', table: 'accounts', customer_id: 'C-04002', account_id: 'A-9022', updated_at: '2026-05-24T08:12:19+07:00' }
      ],
      staged: [
        { stream: 'cdc.customers', sequence: 1, operation: 'INSERT', entity_key: 'C-04001', schema_version: 'v3', validation_status: 'PASS' },
        { stream: 'cdc.customers', sequence: 2, operation: 'UPDATE', entity_key: 'C-04002', schema_version: 'v3', validation_status: 'PASS' },
        { stream: 'cdc.accounts', sequence: 3, operation: 'INSERT', entity_key: 'A-9021', schema_version: 'v2', validation_status: 'PASS' },
        { stream: 'cdc.accounts', sequence: 4, operation: 'UPDATE', entity_key: 'A-9022', schema_version: 'v2', validation_status: 'PASS' }
      ],
      curated: [
        { customer_key: 'C-04001', account_key: 'A-9021', current_flag: true, loaded_to: 'dim_customer_account' },
        { customer_key: 'C-04002', account_key: 'A-9022', current_flag: true, loaded_to: 'dim_customer_account' }
      ]
    }
  ],
  stages: [
    { id: 'extract', name: 'Extract', icon: '01', note: 'Pull events or files from source systems.', description: 'The pipeline connects to APIs, FTP drops, or CDC streams and captures raw payloads with metadata such as ingestion time, source ID, and batch ID.', checks: ['Connection available', 'Credentials valid', 'Source freshness checked'], deliverables: ['Source connector configuration', 'Batch or stream schedule', 'Raw landing metadata'] },
    { id: 'raw', name: 'Raw Landing', icon: '02', note: 'Store the original payload unchanged.', description: 'Raw landing preserves the original payload so the team can replay, audit, or troubleshoot ingestion issues without losing the source context.', checks: ['Raw file or event stored', 'Batch ID assigned', 'Replay path available'], deliverables: ['Raw table or object path', 'Ingestion timestamp', 'Source audit trail'] },
    { id: 'validate', name: 'Validate', icon: '03', note: 'Check schema, keys, duplicates, and business rules.', description: 'Validation separates usable records from failed records. Failed rows are quarantined with reasons so business and technical teams can review them.', checks: ['Required fields present', 'Schema version matched', 'Duplicate and amount rules passed'], deliverables: ['Validation rule set', 'Rejected-row table', 'Data quality summary'] },
    { id: 'stage', name: 'Stage', icon: '04', note: 'Normalize fields into staging tables.', description: 'Staging converts raw payloads into consistent columns, types, naming conventions, and preliminary keys before business transformation.', checks: ['Column mapping applied', 'Types standardized', 'Row counts reconciled'], deliverables: ['Staging table', 'Mapping document', 'Reconciliation report'] },
    { id: 'transform', name: 'Transform', icon: '05', note: 'Apply business logic and prepare curated output.', description: 'Transformation applies joins, enrichment, deduplication, filtering, and business rules to produce analytics-ready data.', checks: ['Business rules applied', 'Failed rows excluded', 'Output schema validated'], deliverables: ['Transformation logic', 'Curated model', 'Data lineage notes'] },
    { id: 'load', name: 'Load & Monitor', icon: '06', note: 'Load warehouse tables and monitor pipeline health.', description: 'The final stage loads curated data into warehouse or mart tables, publishes status, captures logs, and raises alerts when anomalies appear.', checks: ['Warehouse load completed', 'Metrics emitted', 'Alerts reviewed'], deliverables: ['Warehouse/mart tables', 'Monitoring dashboard', 'Operational runbook'] }
  ],
  validationRules: [
    { name: 'Required key check', desc: 'customer_id, order_id, transaction_id, or entity key must be available.', status: 'ok' },
    { name: 'Schema compatibility', desc: 'Incoming payload must match the expected contract or supported schema version.', status: 'ok' },
    { name: 'Duplicate detection', desc: 'Repeated transaction or event IDs are flagged before loading.', status: 'warn' },
    { name: 'Amount sanity check', desc: 'Zero or negative financial amounts are rejected unless explicitly allowed.', status: 'warn' }
  ],
  targets: [
    { name: 'fact_orders', layer: 'Data Warehouse', rows: '12,306', desc: 'Curated order-level facts for reporting and funnel analysis.' },
    { name: 'fact_partner_transactions', layer: 'Data Mart', rows: '8,171', desc: 'Partner transaction facts prepared for BI reporting and reconciliation.' },
    { name: 'dim_customer_account', layer: 'Data Warehouse', rows: '32,640', desc: 'Slow-changing customer and account dimension updated from CDC events.' },
    { name: 'dq_rejection_log', layer: 'Monitoring Store', rows: '203', desc: 'Rejected rows and validation reasons for operational follow-up.' }
  ],
  logs: [
    ['08:12:00', 'INFO', 'Pipeline run requested from control center.'],
    ['08:12:03', 'INFO', 'Source connector initialized and source freshness verified.'],
    ['08:12:08', 'OK', 'Raw payload landed with batch_id assigned.'],
    ['08:12:17', 'INFO', 'Validation started: schema, required keys, duplicate checks, amount sanity checks.'],
    ['08:12:24', 'WARN', 'Some rows moved to rejection log because of missing keys, duplicates, or invalid amounts.'],
    ['08:12:31', 'OK', 'Staging completed and row-count reconciliation passed within threshold.'],
    ['08:12:42', 'OK', 'Transformation completed and curated model generated.'],
    ['08:12:46', 'OK', 'Warehouse/mart load completed and monitoring metrics emitted.']
  ]
};
