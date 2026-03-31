use datafusion::prelude::*;
use datafusion::arrow::util::display::array_value_to_string;
use std::time::Instant;
use tonic::{transport::Server, Request, Response, Status};

pub mod queryengine {
    tonic::include_proto!("queryengine"); 
}

use queryengine::approximate_query_service_server::{ApproximateQueryService, ApproximateQueryServiceServer};
use queryengine::{QueryRequest, QueryResponse};

#[derive(Debug, Default)]
pub struct MyQueryEngine {}

#[tonic::async_trait]
impl ApproximateQueryService for MyQueryEngine {
    async fn execute_query(
        &self,
        request: Request<QueryRequest>,
    ) -> Result<Response<QueryResponse>, Status> {
        let req = request.into_inner();
        let ctx = SessionContext::new();
        
        // 1. Dynamic Data Lake Ingestion
        let table_name = if req.table_name.is_empty() { "ecommerce_dataset".to_string() } else { req.table_name.clone() };
        let file_path = if req.file_path.is_empty() { "data_lake/ecommerce_dataset.csv".to_string() } else { req.file_path.clone() };
        
        ctx.register_csv(&table_name, &file_path, CsvReadOptions::new())
            .await
            .map_err(|e| Status::internal(format!("Failed to ingest: {}", e)))?;

        let start = Instant::now();
        let final_sql = req.sql_query.clone();
        
        println!("Executing Engine Query: {}", final_sql);

        // 2. Execute Query Exactly as Written (Bypasses Grouping Bugs)
        let df = ctx.sql(&final_sql).await.map_err(|e| Status::internal(e.to_string()))?;
        let results = df.collect().await.map_err(|e| Status::internal(e.to_string()))?;
        
        // 3. Extract and Scale
        let mut result_string = "0".to_string();
        if !results.is_empty() && results[0].num_rows() > 0 {
            let batch = &results[0];
            
            // Scan across columns to find the first actual number (ignores text columns)
            for col_idx in 0..batch.num_columns() {
                let raw_val = array_value_to_string(batch.column(col_idx), 0).unwrap_or_default();
                if let Ok(mut num) = raw_val.parse::<f64>() {
                    
                    // Do the AQP scaling math safely in Rust!
                    if req.accuracy_target < 1.0 {
                        num *= 1.0 / (req.accuracy_target as f64);
                    }
                    
                    result_string = num.round().to_string(); // Remove decimals for UI
                    break; 
                }
            }
        }

        Ok(Response::new(QueryResponse {
            result_data: result_string,
            execution_time_ms: start.elapsed().as_millis() as f64,
            error_message: "".to_string(),
        }))
    }
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let addr = "[::1]:50051".parse()?;
    println!("🚀 Rust AQP Muscle listening on {}", addr);
    Server::builder()
        .add_service(ApproximateQueryServiceServer::new(MyQueryEngine::default()))
        .serve(addr)
        .await?;
    Ok(())
}