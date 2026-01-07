using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace BankingChatbot.DataLayer.Migrations
{
    /// <inheritdoc />
    public partial class FreshStart : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Faqs",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Question = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Answer = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    Category = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Faqs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    CustomerNo = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Role = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Accounts",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    AccountNumber = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    AccountType = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Balance = table.Column<decimal>(type: "decimal(15,2)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Accounts", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Accounts_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ChatLogs",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    Message = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Reply = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    Intent = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    SessionId = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    IsResolved = table.Column<bool>(type: "bit", nullable: false),
                    Timestamp = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ChatLogs", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ChatLogs_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Loans",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    LoanType = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Amount = table.Column<decimal>(type: "decimal(15,2)", nullable: false),
                    InterestRate = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    AppliedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Loans", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Loans_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Cards",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AccountId = table.Column<int>(type: "int", nullable: false),
                    CardNumber = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    CardType = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    CreditLimit = table.Column<decimal>(type: "decimal(15,2)", nullable: true),
                    AvailableLimit = table.Column<decimal>(type: "decimal(15,2)", nullable: true),
                    ExpiryDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    IsBlocked = table.Column<bool>(type: "bit", nullable: false),
                    IssuedDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Cards", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Cards_Accounts_AccountId",
                        column: x => x.AccountId,
                        principalTable: "Accounts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Transactions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AccountId = table.Column<int>(type: "int", nullable: false),
                    TransactionDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TxnType = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Amount = table.Column<decimal>(type: "decimal(15,2)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    ReferenceId = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Transactions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Transactions_Accounts_AccountId",
                        column: x => x.AccountId,
                        principalTable: "Accounts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Faqs",
                columns: new[] { "Id", "Answer", "Category", "Question" },
                values: new object[,]
                {
                    { 1, "Our branches operate from 9:00 AM to 5:00 PM, Monday to Saturday. We are closed on Sundays and public holidays.", "Branch", "What are your branch timings?" },
                    { 2, "Immediately call our 24/7 helpline at 1800-425-3800 to block your card. You can also visit the nearest branch to apply for a new card.", "Card", "What should I do if my ATM card is lost or stolen?" },
                    { 3, "You can apply for loans online through internet banking, visit our branch, or call our customer care. Required documents include income proof, ID proof, and address proof.", "Loan", "How can I apply for a loan?" },
                    { 4, "NEFT transactions up to ₹10,000 are free. RTGS charges start from ₹25. Please check our website for detailed charges.", "Transfer", "What are the charges for NEFT/RTGS transactions?" },
                    { 5, "You can reach us at 1800-425-3800 (24/7), email customercare@bankingchatbot.com, or visit your nearest branch during working hours.", "Support", "How can I contact customer support?" }
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "CustomerNo", "Email", "IsActive", "Name", "PasswordHash", "Role" },
                values: new object[,]
                {
                    { 1, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3881), "ADMIN001", "admin@bank.com", true, "Bank Admin", "$2a$11$Zux29Pa/Fz7mWwv1dzyZH.UYPa7sx.wc0zKaN/WyDt31U/oVvX.TK", "Admin" },
                    { 2, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3886), "CUST001", "ravi@test.com", true, "Ravi Kumar", "$2a$11$I7W.KorAnHo/B5UP6S.KeOnsApemV7Q4St3Dpa..HQhuqglfIQqY2", "Customer" },
                    { 3, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3889), "CUST002", "priya@test.com", true, "Priya Sharma", "$2a$11$zgToWkFw4GtDTHasxoaBsuzR3UrrHsQFfDZ94kWIFeCBe5J68K.Ka", "Customer" },
                    { 4, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3892), "CUST003", "suresh@test.com", true, "Suresh Gowda", "$2a$11$J3kwtDYl//beqlzV5PFxCek2s4t6l70BEnGkY.QxjsMp.qXQIcbxi", "Customer" }
                });

            migrationBuilder.InsertData(
                table: "Accounts",
                columns: new[] { "Id", "AccountNumber", "AccountType", "Balance", "CreatedAt", "IsActive", "UserId" },
                values: new object[,]
                {
                    { 1, "BCBC000123456789", "Savings", 25000.00m, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4135), true, 2 },
                    { 2, "BCBC000987654321", "Savings", 75000.00m, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4140), true, 3 },
                    { 3, "BCBC000555666777", "Current", 150000.00m, new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4143), true, 4 }
                });

            migrationBuilder.InsertData(
                table: "Loans",
                columns: new[] { "Id", "Amount", "AppliedDate", "InterestRate", "LoanType", "Status", "UserId" },
                values: new object[,]
                {
                    { 1, 5000000.00m, new DateTime(2025, 12, 24, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4248), 8.5m, "Home Loan", "UnderReview", 2 },
                    { 2, 800000.00m, new DateTime(2025, 11, 19, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4257), 9.2m, "Car Loan", "Approved", 3 },
                    { 3, 1500000.00m, new DateTime(2025, 10, 20, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4260), 11.0m, "Business Loan", "Active", 4 }
                });

            migrationBuilder.InsertData(
                table: "Cards",
                columns: new[] { "Id", "AccountId", "AvailableLimit", "CardNumber", "CardType", "CreditLimit", "ExpiryDate", "IsActive", "IsBlocked", "IssuedDate" },
                values: new object[,]
                {
                    { 1, 1, null, "4532123456789012", "Debit", null, new DateTime(2028, 12, 31, 0, 0, 0, 0, DateTimeKind.Unspecified), true, false, new DateTime(2024, 1, 15, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 2, 2, 85000.00m, "5412345678901234", "Credit", 100000.00m, new DateTime(2029, 6, 30, 0, 0, 0, 0, DateTimeKind.Unspecified), true, false, new DateTime(2024, 6, 20, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 3, 3, null, "4111111111111111", "Debit", null, new DateTime(2027, 8, 31, 0, 0, 0, 0, DateTimeKind.Unspecified), true, false, new DateTime(2023, 8, 10, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 4, 3, 150000.00m, "5555555555554444", "Credit", 200000.00m, new DateTime(2030, 3, 31, 0, 0, 0, 0, DateTimeKind.Unspecified), true, false, new DateTime(2024, 3, 5, 0, 0, 0, 0, DateTimeKind.Unspecified) }
                });

            migrationBuilder.InsertData(
                table: "Transactions",
                columns: new[] { "Id", "AccountId", "Amount", "Description", "ReferenceId", "TransactionDate", "TxnType" },
                values: new object[,]
                {
                    { 1, 1, 50000.00m, "Salary Credit", "SAL001", new DateTime(2026, 1, 1, 10, 0, 0, 0, DateTimeKind.Utc), "Credit" },
                    { 2, 1, 2000.00m, "ATM Withdrawal", "ATM123", new DateTime(2026, 1, 2, 14, 30, 0, 0, DateTimeKind.Utc), "Debit" },
                    { 3, 1, 1000.00m, "UPI Refund", "UPI456", new DateTime(2026, 1, 3, 11, 15, 0, 0, DateTimeKind.Utc), "Credit" },
                    { 4, 1, 500.00m, "Online Shopping", "UPI789", new DateTime(2026, 1, 4, 16, 45, 0, 0, DateTimeKind.Utc), "Debit" },
                    { 5, 1, 25000.00m, "Interest Credit", "INT001", new DateTime(2026, 1, 5, 9, 30, 0, 0, DateTimeKind.Utc), "Credit" },
                    { 6, 2, 30000.00m, "Project Payment", "PRJ001", new DateTime(2026, 1, 6, 10, 0, 0, 0, DateTimeKind.Utc), "Credit" },
                    { 7, 2, 5000.00m, "Rent", "RENT001", new DateTime(2026, 1, 7, 12, 0, 0, 0, DateTimeKind.Utc), "Debit" },
                    { 8, 3, 100000.00m, "Business Credit", "BUS001", new DateTime(2026, 1, 6, 9, 30, 0, 0, DateTimeKind.Utc), "Credit" },
                    { 9, 3, 20000.00m, "Vendor Payment", "VEN001", new DateTime(2026, 1, 7, 15, 0, 0, 0, DateTimeKind.Utc), "Debit" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Accounts_AccountNumber",
                table: "Accounts",
                column: "AccountNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Accounts_UserId",
                table: "Accounts",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Cards_AccountId",
                table: "Cards",
                column: "AccountId");

            migrationBuilder.CreateIndex(
                name: "IX_Cards_CardNumber",
                table: "Cards",
                column: "CardNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ChatLogs_UserId",
                table: "ChatLogs",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Loans_UserId",
                table: "Loans",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Transactions_AccountId",
                table: "Transactions",
                column: "AccountId");

            migrationBuilder.CreateIndex(
                name: "IX_Users_CustomerNo",
                table: "Users",
                column: "CustomerNo",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Users_Email",
                table: "Users",
                column: "Email",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Cards");

            migrationBuilder.DropTable(
                name: "ChatLogs");

            migrationBuilder.DropTable(
                name: "Faqs");

            migrationBuilder.DropTable(
                name: "Loans");

            migrationBuilder.DropTable(
                name: "Transactions");

            migrationBuilder.DropTable(
                name: "Accounts");

            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
