import pandas as pd


def load_data(file_path):
    df = pd.read_csv(file_path)

    print("Dataset loaded:")
    print(df.shape)

    return df


def clean_data(df):

    df = df.copy()

    # Remove duplicate records
    df = df.drop_duplicates()

    # Remove rows with missing important values
    df = df.dropna()

    return df