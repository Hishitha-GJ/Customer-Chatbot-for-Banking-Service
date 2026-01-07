using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BankingChatbot.DataLayer.Migrations
{
    /// <inheritdoc />
    public partial class AddProfileImagePath : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ProfileImagePath",
                table: "Users",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.UpdateData(
                table: "Accounts",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(894));

            migrationBuilder.UpdateData(
                table: "Accounts",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(899));

            migrationBuilder.UpdateData(
                table: "Accounts",
                keyColumn: "Id",
                keyValue: 3,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(902));

            migrationBuilder.UpdateData(
                table: "Loans",
                keyColumn: "Id",
                keyValue: 1,
                column: "AppliedDate",
                value: new DateTime(2025, 12, 27, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(1004));

            migrationBuilder.UpdateData(
                table: "Loans",
                keyColumn: "Id",
                keyValue: 2,
                column: "AppliedDate",
                value: new DateTime(2025, 11, 22, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(1014));

            migrationBuilder.UpdateData(
                table: "Loans",
                keyColumn: "Id",
                keyValue: 3,
                column: "AppliedDate",
                value: new DateTime(2025, 10, 23, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(1017));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "ProfileImagePath" },
                values: new object[] { new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(623), null });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "ProfileImagePath" },
                values: new object[] { new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(628), null });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "ProfileImagePath" },
                values: new object[] { new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(632), null });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "CreatedAt", "ProfileImagePath" },
                values: new object[] { new DateTime(2026, 1, 6, 7, 22, 40, 360, DateTimeKind.Utc).AddTicks(635), null });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ProfileImagePath",
                table: "Users");

            migrationBuilder.UpdateData(
                table: "Accounts",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4135));

            migrationBuilder.UpdateData(
                table: "Accounts",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4140));

            migrationBuilder.UpdateData(
                table: "Accounts",
                keyColumn: "Id",
                keyValue: 3,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4143));

            migrationBuilder.UpdateData(
                table: "Loans",
                keyColumn: "Id",
                keyValue: 1,
                column: "AppliedDate",
                value: new DateTime(2025, 12, 24, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4248));

            migrationBuilder.UpdateData(
                table: "Loans",
                keyColumn: "Id",
                keyValue: 2,
                column: "AppliedDate",
                value: new DateTime(2025, 11, 19, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4257));

            migrationBuilder.UpdateData(
                table: "Loans",
                keyColumn: "Id",
                keyValue: 3,
                column: "AppliedDate",
                value: new DateTime(2025, 10, 20, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(4260));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3881));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3886));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3889));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4,
                column: "CreatedAt",
                value: new DateTime(2026, 1, 3, 7, 10, 53, 457, DateTimeKind.Utc).AddTicks(3892));
        }
    }
}
