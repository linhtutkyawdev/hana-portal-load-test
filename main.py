import requests
import csv

def main():
    BASE_URL = "https://portal-dev.hanamicrofinance.com.mm"
    LOGIN_URL = f"{BASE_URL}/api/auth/login"

    # Example users (replace with real ones)
    users = []

    # Read users from CSV
    with open("load_test_08.csv", newline="") as csvfile:
        reader = csv.DictReader(csvfile)

        for row in reader:
            users.append({
                "email": row["email"],
                "password": row["password"]
            })

    tokens = []

    for user in users:
        try:
            if not user["email"]:
                continue
            res = requests.post(LOGIN_URL, json={"params":user})

            if res.status_code == 200:
                data = res.json()

                token = (
                    data.get("result", {})
                        .get("data", {})
                        .get("access_token")
                )

                if token:
                    tokens.append({
                        "email": user["email"],
                        "password": user["password"],
                        "token": token
                    })
                    print(f"✅ {user['email']} logged in")
                else:
                    print(f"❌ No token for {user['email']}")
                    print(res.json())  # 👈 add this
            else:
                print(f"❌ Failed {user['email']} - {res.status_code}")

        except Exception as e:
            print(f"❌ Error for {user['email']}: {e}")

    # # Save to file
    # with open("tokens.json", "w") as f:
    #     json.dump(tokens, f, indent=2)

    # print(f"\nSaved {len(tokens)} tokens to tokens.json")
    
    # Save to CSV
    with open("tokens.csv", "w", newline="") as csvfile:
        writer = csv.DictWriter(
            csvfile,
            fieldnames=["email", "password", "token"]
        )

        writer.writeheader()

        for token_data in tokens:
            writer.writerow(token_data)

    print(f"\nSaved {len(tokens)} tokens to tokens.csv")


if __name__ == "__main__":
    main()
